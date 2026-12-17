# Vidya (विद्या) - Pure Python Knowledge & Quiz Engine

> 100% Pure Python (Standard Library Only). Zero `pip` dependencies. Runs on any Python 3.8+ installation.

---

## 🚀 Quick Start

### 1. Interactive Terminal Quiz & Encyclopedia
```bash
python3 vidya.py
# or
python3 app.py
```

### 2. Instant 10-Question Blitz Mode
```bash
python3 vidya.py --blitz
```

### 3. Sudden Death / Survival Mode
Keep answering until you miss a question!
```bash
python3 vidya.py --survival
```

### 4. Quiz Master (Live Host Mode)
Host competitive offline quiz sessions with 2 to 6 teams, custom scoring (+10/-5/pass), round-by-round moderating, and automated podium standings:
```bash
python3 vidya.py --host
```

### 5. Historical Encyclopedia & Loksewa Study Notes
Browse extensive chronological notes, executive summaries in Nepali, key reforms, and historical figures across World History, Nepal History, and South Asia:
```bash
python3 vidya.py --notes
```

### 6. Search Knowledge Bank
Instant query against thousands of questions, topics, and facts:
```bash
python3 vidya.py --search "Mesopotamia"
python3 vidya.py --search "Licchavi"
python3 vidya.py --search "Einstein"
```

### 7. Built-in Pure Python Web Server
Launch a local browser web UI powered by Python's built-in `http.server`:
```bash
python3 vidya.py --web
# Server runs at: http://localhost:8080
```
Or specify a custom port:
```bash
python3 vidya.py --web --port 3000
```

---

## 📂 Architecture

- **`vidya.py` / `app.py`**: Main application logic, interactive terminal UI, quiz engine, game modes, host manager, and HTTP server.
- **`questions.json`**: Master question bank containing verified questions across History (World, Nepal, South Asia), Science & Technology, Economics & Business, Geography, Arts & Literature, and Culture.
- **`history_notes.json`**: Comprehensive study units covering major world civilizations, revolutions, world wars, Cold War, Nepalese dynasties, and South Asian history.
- **`vidya_stats.json`**: Automatically generated local player profile saving quiz history, category accuracy, and daily streaks.
