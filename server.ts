import express from 'express';
import path from 'path';
import http from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;
const server = http.createServer(app);

app.use(express.json());

// In-memory sessions store for Quiz Master live hosting
interface ClientConnection {
  ws: WebSocket;
  participantId: string;
  sessionCode: string;
  isHost: boolean;
  name: string;
  teamId: string;
}

interface ServerSession {
  sessionCode: string;
  programId: string;
  programTitle: string;
  hostWs: WebSocket;
  currentRoundIndex: number;
  currentQuestionIndex: number;
  status: string;
  timerSec: number;
  timerRunning: boolean;
  connectedParticipants: { id: string; name: string; teamId: string; isHost?: boolean }[];
  participantAnswers: { participantId: string; participantName: string; teamId: string; answer: string; timestamp: number; isCorrect?: boolean }[];
  buzzes: { participantId: string; participantName: string; teamId: string; teamName: string; timestamp: number; responseTimeSec: number }[];
  scores: Record<string, number>;
  rounds: any[];
  teams: any[];
}

const activeSessions: Record<string, ServerSession> = {};
const clients: Map<WebSocket, ClientConnection> = new Map();

// Helper to broadcast state to all clients in a session
function broadcastSessionState(sessionCode: string) {
  const session = activeSessions[sessionCode];
  if (!session) return;

  const payload = JSON.stringify({
    type: 'session_state',
    state: {
      sessionCode: session.sessionCode,
      programId: session.programId,
      programTitle: session.programTitle,
      currentRoundIndex: session.currentRoundIndex,
      currentQuestionIndex: session.currentQuestionIndex,
      status: session.status,
      timerSec: session.timerSec,
      timerRunning: session.timerRunning,
      connectedParticipants: session.connectedParticipants,
      participantAnswers: session.participantAnswers,
      buzzes: session.buzzes,
      scores: session.scores,
      rounds: session.rounds,
      teams: session.teams
    }
  });

  clients.forEach((client) => {
    if (client.sessionCode === sessionCode && client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(payload);
    }
  });
}

// WebSocket Server
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  ws.on('message', (messageRaw) => {
    try {
      const msg = JSON.parse(messageRaw.toString());

      if (msg.type === 'create_session') {
        const { sessionCode, program } = msg;
        const newSession: ServerSession = {
          sessionCode,
          programId: program.id,
          programTitle: program.title,
          hostWs: ws,
          currentRoundIndex: 0,
          currentQuestionIndex: 0,
          status: 'waiting',
          timerSec: program.rounds[0]?.timeLimitSec || 30,
          timerRunning: false,
          connectedParticipants: [],
          participantAnswers: [],
          buzzes: [],
          scores: {},
          rounds: program.rounds || [],
          teams: program.teams || []
        };

        // Initialize team scores
        (program.teams || []).forEach((t: any) => {
          newSession.scores[t.id] = t.score || 0;
        });

        activeSessions[sessionCode] = newSession;

        clients.set(ws, {
          ws,
          participantId: 'host',
          sessionCode,
          isHost: true,
          name: 'Host (Quiz Master)',
          teamId: ''
        });

        ws.send(JSON.stringify({ type: 'session_created', sessionCode }));
        broadcastSessionState(sessionCode);
      } else if (msg.type === 'join_session') {
        const { sessionCode, participantId, participantName, teamId } = msg;
        const session = activeSessions[sessionCode];

        if (!session) {
          ws.send(JSON.stringify({ type: 'error', message: 'Session code not found' }));
          return;
        }

        clients.set(ws, {
          ws,
          participantId,
          sessionCode,
          isHost: false,
          name: participantName,
          teamId
        });

        // Add to connected list if not present
        if (!session.connectedParticipants.some((p) => p.id === participantId)) {
          session.connectedParticipants.push({
            id: participantId,
            name: participantName,
            teamId
          });
        }

        ws.send(JSON.stringify({ type: 'joined_success', sessionCode }));
        broadcastSessionState(sessionCode);
      } else if (msg.type === 'host_action') {
        const { sessionCode, action, data } = msg;
        const session = activeSessions[sessionCode];
        if (!session) return;

        if (action === 'set_status') {
          session.status = data.status;
          if (data.status === 'question_active') {
            session.buzzes = []; // Clear previous buzz queue
          }
        } else if (action === 'next_question') {
          const round = session.rounds[session.currentRoundIndex];
          if (round && session.currentQuestionIndex < round.questionIds.length - 1) {
            session.currentQuestionIndex += 1;
          } else if (session.currentRoundIndex < session.rounds.length - 1) {
            session.currentRoundIndex += 1;
            session.currentQuestionIndex = 0;
          } else {
            session.status = 'finished';
          }
          session.status = 'question_active';
          session.participantAnswers = [];
          session.buzzes = [];
          session.timerSec = session.rounds[session.currentRoundIndex]?.timeLimitSec || 30;
          session.timerRunning = false;
        } else if (action === 'update_timer') {
          session.timerSec = data.timerSec;
          session.timerRunning = data.timerRunning;
        } else if (action === 'award_points') {
          const { teamId, points } = data;
          session.scores[teamId] = (session.scores[teamId] || 0) + points;
        } else if (action === 'override_scores') {
          session.scores = data.scores;
        }

        broadcastSessionState(sessionCode);
      } else if (msg.type === 'submit_answer') {
        const { sessionCode, participantId, participantName, teamId, answer } = msg;
        const session = activeSessions[sessionCode];
        if (!session) return;

        session.participantAnswers.push({
          participantId,
          participantName,
          teamId,
          answer,
          timestamp: Date.now()
        });

        broadcastSessionState(sessionCode);
      } else if (msg.type === 'press_buzz') {
        const { sessionCode, participantId, participantName, teamId, teamName, responseTimeSec } = msg;
        const session = activeSessions[sessionCode];
        if (!session) return;

        // Prevent duplicate buzz from same team
        if (!session.buzzes.some((b) => b.teamId === teamId)) {
          session.buzzes.push({
            participantId,
            participantName,
            teamId,
            teamName,
            timestamp: Date.now(),
            responseTimeSec: responseTimeSec || 0.5
          });
        }

        broadcastSessionState(sessionCode);
      }
    } catch (e) {
      console.error('Error handling WS message', e);
    }
  });

  ws.on('close', () => {
    const client = clients.get(ws);
    if (client) {
      const session = activeSessions[client.sessionCode];
      if (session) {
        session.connectedParticipants = session.connectedParticipants.filter(
          (p) => p.id !== client.participantId
        );
        broadcastSessionState(client.sessionCode);
      }
      clients.delete(ws);
    }
  });
});

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', serverTime: Date.now() });
});

app.get('/api/local-ip', (req, res) => {
  const host = req.headers.host || 'localhost:3000';
  res.json({ host, appUrl: process.env.APP_URL || `http://${host}` });
});

// Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Vidya server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
