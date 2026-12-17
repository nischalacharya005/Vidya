import { LiveSessionState, QuizProgram } from '../types';

export type SessionStateCallback = (state: LiveSessionState) => void;

export class WebSocketClient {
  private socket: WebSocket | null = null;
  private sessionCode: string | null = null;
  private onStateChangeCallbacks: SessionStateCallback[] = [];
  private isConnected: boolean = false;
  private mockState: LiveSessionState | null = null;

  connect(): Promise<boolean> {
    return new Promise((resolve) => {
      try {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const wsUrl = `${protocol}//${window.location.host}`;

        this.socket = new WebSocket(wsUrl);

        this.socket.onopen = () => {
          this.isConnected = true;
          resolve(true);
        };

        this.socket.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.type === 'session_state' && data.state) {
              this.notifyStateChange(data.state);
            }
          } catch (e) {
            console.error('WS Parse error', e);
          }
        };

        this.socket.onerror = (err) => {
          console.warn('WS error, using local fallback state if needed', err);
          this.isConnected = false;
          resolve(false);
        };

        this.socket.onclose = () => {
          this.isConnected = false;
        };
      } catch (e) {
        console.warn('WS failed to connect', e);
        this.isConnected = false;
        resolve(false);
      }
    });
  }

  subscribeState(callback: SessionStateCallback): () => void {
    this.onStateChangeCallbacks.push(callback);
    if (this.mockState) {
      callback(this.mockState);
    }
    return () => {
      this.onStateChangeCallbacks = this.onStateChangeCallbacks.filter((c) => c !== callback);
    };
  }

  private notifyStateChange(state: LiveSessionState) {
    this.mockState = state;
    this.onStateChangeCallbacks.forEach((cb) => cb(state));
  }

  // Host creates session
  createSession(sessionCode: string, program: QuizProgram) {
    this.sessionCode = sessionCode;

    // Local mock state fallback
    const initialScores: Record<string, number> = {};
    program.teams.forEach((t) => {
      initialScores[t.id] = t.score || 0;
    });

    const initialState: LiveSessionState = {
      sessionCode,
      programId: program.id,
      programTitle: program.title,
      currentRoundIndex: 0,
      currentQuestionIndex: 0,
      status: 'waiting',
      timerSec: program.rounds[0]?.timeLimitSec || 30,
      timerRunning: false,
      connectedParticipants: [
        { id: 'p_1', name: 'Team Everest Rep', teamId: program.teams[0]?.id || 't1' },
        { id: 'p_2', name: 'Team Annapurna Rep', teamId: program.teams[1]?.id || 't2' }
      ],
      participantAnswers: [],
      buzzes: [],
      scores: initialScores
    };

    this.notifyStateChange(initialState);

    if (this.socket && this.isConnected) {
      this.socket.send(
        JSON.stringify({
          type: 'create_session',
          sessionCode,
          program
        })
      );
    }
  }

  // Participant joins session
  joinSession(sessionCode: string, participantName: string, teamId: string) {
    this.sessionCode = sessionCode;
    if (this.socket && this.isConnected) {
      this.socket.send(
        JSON.stringify({
          type: 'join_session',
          sessionCode,
          participantId: `part_${Date.now()}`,
          participantName,
          teamId
        })
      );
    }
  }

  // Host updates state
  sendHostAction(action: string, data?: any) {
    if (this.socket && this.isConnected && this.sessionCode) {
      this.socket.send(
        JSON.stringify({
          type: 'host_action',
          sessionCode: this.sessionCode,
          action,
          data
        })
      );
    }

    // Update local state copy synchronously
    if (this.mockState) {
      const state = { ...this.mockState };
      if (action === 'set_status') {
        state.status = data.status;
        if (data.status === 'question_active') {
          state.buzzes = [];
        }
      } else if (action === 'update_timer') {
        state.timerSec = data.timerSec;
        state.timerRunning = data.timerRunning;
      } else if (action === 'award_points') {
        state.scores[data.teamId] = (state.scores[data.teamId] || 0) + data.points;
      }
      this.notifyStateChange(state);
    }
  }

  // Participant submits answer
  submitAnswer(participantName: string, teamId: string, answer: string) {
    if (this.socket && this.isConnected && this.sessionCode) {
      this.socket.send(
        JSON.stringify({
          type: 'submit_answer',
          sessionCode: this.sessionCode,
          participantId: `p_${participantName}`,
          participantName,
          teamId,
          answer
        })
      );
    }
  }

  // Participant buzzes
  pressBuzz(participantName: string, teamId: string, teamName: string) {
    if (this.socket && this.isConnected && this.sessionCode) {
      this.socket.send(
        JSON.stringify({
          type: 'press_buzz',
          sessionCode: this.sessionCode,
          participantId: `p_${participantName}`,
          participantName,
          teamId,
          teamName,
          responseTimeSec: 0.8
        })
      );
    }
  }
}

export const wsClient = new WebSocketClient();
