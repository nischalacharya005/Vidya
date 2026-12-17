#!/usr/bin/env python3
"""
Vidya (विद्या) - Comprehensive Knowledge Encyclopedia & Quiz Engine
Developed in 100% Pure Python (Standard Library Only - No external dependencies required).

Features:
  - Solo Quiz Mode (filter by Category, Subcategory, Difficulty, Count)
  - Quick Blitz Mode (10 random questions)
  - Sudden Death Survival Mode
  - Quiz Master / Live Host Mode (multi-team rounds, buzzer, scoring, leaderboards)
  - History Encyclopedia & Loksewa Study Notes (World, Nepal, South Asia)
  - Knowledge Bank Search Engine
  - Player Statistics, Streaks, and Performance Tracking
  - Built-in Pure Python Web Server Mode (run with `python3 vidya.py --web`)

Usage:
  python3 vidya.py               # Interactive Terminal App
  python3 vidya.py --blitz       # Instant 10-Question Blitz
  python3 vidya.py --survival    # Sudden Death Mode
  python3 vidya.py --host        # Quiz Master Hosting Mode
  python3 vidya.py --notes       # History Encyclopedia Notes
  python3 vidya.py --search <q>  # Search questions and facts
  python3 vidya.py --web [8080]  # Launch Built-in Web Server
"""

import sys
import os
import json
import random
import time
import argparse
from datetime import datetime, date
from dataclasses import dataclass, field, asdict
from typing import List, Dict, Optional, Any
from http.server import HTTPServer, BaseHTTPRequestHandler
import urllib.parse

# ==============================================================================
# Terminal Color & Styling Utilities
# ==============================================================================

class Style:
    RESET = "\033[0m"
    BOLD = "\033[1m"
    DIM = "\033[2m"
    ITALIC = "\033[3m"
    UNDERLINE = "\033[4m"

    # Foreground colors
    BLACK = "\033[30m"
    RED = "\033[31m"
    GREEN = "\033[32m"
    YELLOW = "\033[33m"
    BLUE = "\033[34m"
    MAGENTA = "\033[35m"
    CYAN = "\033[36m"
    WHITE = "\033[37m"

    # Bright foreground colors
    BRIGHT_BLACK = "\033[90m"
    BRIGHT_RED = "\033[91m"
    BRIGHT_GREEN = "\033[92m"
    BRIGHT_YELLOW = "\033[93m"
    BRIGHT_BLUE = "\033[94m"
    BRIGHT_MAGENTA = "\033[95m"
    BRIGHT_CYAN = "\033[96m"
    BRIGHT_WHITE = "\033[97m"

    # Background colors
    BG_DARK = "\033[40m"
    BG_BLUE = "\033[44m"
    BG_AMBER = "\033[43m"

# Disable ANSI colors if terminal does not support or NO_COLOR is set
if not sys.stdout.isatty() or os.environ.get("NO_COLOR"):
    for attr in dir(Style):
        if not attr.startswith("__"):
            setattr(Style, attr, "")


def clear_screen():
    if sys.stdout.isatty():
        os.system('cls' if os.name == 'nt' else 'clear')


def print_banner():
    banner = f"""
{Style.BRIGHT_YELLOW}======================================================================{Style.RESET}
{Style.BRIGHT_YELLOW}{Style.BOLD}     __     _____ ____  __   __    _    
     \\ \\   / /_ _|  _ \\ \\ \\ / /   / \\   
      \\ \\ / / | || | | | \\ V /   / _ \\  
       \\ V /  | || |_| |  | |   / ___ \\ 
        \\_/  |___|____/   |_|  /_/   \\_\\ {Style.RESET}
{Style.BRIGHT_CYAN}    विद्या | Knowledge Encyclopedia & Offline Quiz Engine{Style.RESET}
{Style.DIM}      Science * Economics * World & Nepal History * Geography * Culture{Style.RESET}
{Style.BRIGHT_YELLOW}======================================================================{Style.RESET}
"""
    print(banner)


# ==============================================================================
# Data Models
# ==============================================================================

@dataclass
class Question:
    id: str
    category: str
    subcategory: str
    topic: str
    question_type: str
    question: str
    option_a: str
    option_b: str
    option_c: str
    option_d: str
    correct_answer: str  # 'A', 'B', 'C', 'D'
    explanation: str
    difficulty: str  # 'easy', 'medium', 'hard'
    tags: List[str] = field(default_factory=list)
    language: str = "en"

    def get_options_dict(self) -> Dict[str, str]:
        return {
            'A': self.option_a,
            'B': self.option_b,
            'C': self.option_c,
            'D': self.option_d
        }

    def get_correct_text(self) -> str:
        return self.get_options_dict().get(self.correct_answer.upper(), "")


@dataclass
class HistoryNote:
    id: str
    region: str  # 'world', 'nepal', 'south_asia'
    period: str
    era: str
    title: str
    subcategory: str
    nepaliSummary: str
    keyFacts: List[str]
    importantFigures: List[str]
    keyReforms: List[str]
    iconName: str = "ScrollText"


# ==============================================================================
# Database & Storage Loader
# ==============================================================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
QUESTIONS_FILE = os.path.join(BASE_DIR, "questions.json")
NOTES_FILE = os.path.join(BASE_DIR, "history_notes.json")
STATS_FILE = os.path.join(BASE_DIR, "vidya_stats.json")

def load_questions() -> List[Question]:
    """Load questions from questions.json if available, or fallback to core questions."""
    questions: List[Question] = []
    if os.path.exists(QUESTIONS_FILE):
        try:
            with open(QUESTIONS_FILE, 'r', encoding='utf-8') as f:
                data = json.load(f)
                for item in data:
                    questions.append(Question(
                        id=item.get('id', ''),
                        category=item.get('category', 'general'),
                        subcategory=item.get('subcategory', ''),
                        topic=item.get('topic', ''),
                        question_type=item.get('question_type', 'mcq'),
                        question=item.get('question', ''),
                        option_a=item.get('option_a', ''),
                        option_b=item.get('option_b', ''),
                        option_c=item.get('option_c', ''),
                        option_d=item.get('option_d', ''),
                        correct_answer=item.get('correct_answer', 'A'),
                        explanation=item.get('explanation', ''),
                        difficulty=item.get('difficulty', 'medium'),
                        tags=item.get('tags', []),
                        language=item.get('language', 'en')
                    ))
            return questions
        except Exception as e:
            print(f"{Style.RED}Error reading questions.json: {e}{Style.RESET}")

    # Fallback default questions if file is not found
    return [
        Question(
            id="nh_001",
            category="history",
            subcategory="History of Nepal: Ancient Dynasties (Gopal, Kirant, Licchavi, Som)",
            topic="Gopal Dynasty",
            question_type="mcq",
            question="According to historical chronicles, who was the first king of Nepal crowned by Sage Ne Muni at Teku Dovan?",
            option_a="Yalamber",
            option_b="Bhuktamana (Bhumigupta)",
            option_c="Varasimha",
            option_d="Dharmadatta",
            correct_answer="B",
            explanation="Sage Ne Muni meditated at Teku Dovan and selected Bhuktamana (Bhumigupta) as the first monarch of Nepal.",
            difficulty="easy",
            tags=["nepal history", "gopal dynasty"]
        ),
        Question(
            id="wh_anc_001",
            category="history",
            subcategory="World History: Ancient Civilizations",
            topic="Mesopotamia",
            question_type="mcq",
            question="Which ancient civilization invented Cuneiform, considered the world's earliest known writing system?",
            option_a="Ancient Egyptians",
            option_b="Sumerians of Mesopotamia",
            option_c="Minoans of Crete",
            option_d="Phoenicians",
            correct_answer="B",
            explanation="The Sumerians developed Cuneiform script around 3400 BCE on clay tablets.",
            difficulty="easy",
            tags=["world history", "mesopotamia", "cuneiform"]
        )
    ]


def load_history_notes() -> List[HistoryNote]:
    """Load history notes from history_notes.json if available."""
    notes: List[HistoryNote] = []
    if os.path.exists(NOTES_FILE):
        try:
            with open(NOTES_FILE, 'r', encoding='utf-8') as f:
                data = json.load(f)
                for item in data:
                    notes.append(HistoryNote(
                        id=item.get('id', ''),
                        region=item.get('region', 'world'),
                        period=item.get('period', ''),
                        era=item.get('era', ''),
                        title=item.get('title', ''),
                        subcategory=item.get('subcategory', ''),
                        nepaliSummary=item.get('nepaliSummary', ''),
                        keyFacts=item.get('keyFacts', []),
                        importantFigures=item.get('importantFigures', []),
                        keyReforms=item.get('keyReforms', []),
                        iconName=item.get('iconName', 'ScrollText')
                    ))
            return notes
        except Exception as e:
            print(f"{Style.RED}Error reading history_notes.json: {e}{Style.RESET}")
    return []


# ==============================================================================
# Player Statistics & Persistence
# ==============================================================================

class StatsManager:
    @staticmethod
    def load_stats() -> Dict[str, Any]:
        default_stats = {
            "totalQuizzesTaken": 0,
            "totalQuestionsAnswered": 0,
            "totalCorrectAnswers": 0,
            "currentStreak": 1,
            "longestStreak": 1,
            "lastActiveDate": str(date.today()),
            "categoryAccuracy": {},
            "history": []
        }
        if os.path.exists(STATS_FILE):
            try:
                with open(STATS_FILE, 'r', encoding='utf-8') as f:
                    return json.load(f)
            except Exception:
                return default_stats
        return default_stats

    @staticmethod
    def save_quiz_result(mode: str, total_q: int, correct_q: int, category: str):
        stats = StatsManager.load_stats()
        stats["totalQuizzesTaken"] = stats.get("totalQuizzesTaken", 0) + 1
        stats["totalQuestionsAnswered"] = stats.get("totalQuestionsAnswered", 0) + total_q
        stats["totalCorrectAnswers"] = stats.get("totalCorrectAnswers", 0) + correct_q

        # Update streak
        today_str = str(date.today())
        last_date_str = stats.get("lastActiveDate", "")
        if last_date_str:
            try:
                last_date = datetime.strptime(last_date_str, "%Y-%m-%d").date()
                delta = (date.today() - last_date).days
                if delta == 1:
                    stats["currentStreak"] = stats.get("currentStreak", 0) + 1
                elif delta > 1:
                    stats["currentStreak"] = 1
            except Exception:
                stats["currentStreak"] = 1
        stats["lastActiveDate"] = today_str
        if stats["currentStreak"] > stats.get("longestStreak", 1):
            stats["longestStreak"] = stats["currentStreak"]

        # Category stats
        cat_stats = stats.get("categoryAccuracy", {})
        if category not in cat_stats:
            cat_stats[category] = {"total": 0, "correct": 0}
        cat_stats[category]["total"] += total_q
        cat_stats[category]["correct"] += correct_q
        stats["categoryAccuracy"] = cat_stats

        # History log
        history = stats.get("history", [])
        history.append({
            "date": datetime.now().strftime("%Y-%m-%d %H:%M"),
            "mode": mode,
            "category": category,
            "score": f"{correct_q}/{total_q}",
            "percentage": round((correct_q / total_q) * 100, 1) if total_q > 0 else 0
        })
        stats["history"] = history[-30:]  # keep last 30

        try:
            with open(STATS_FILE, 'w', encoding='utf-8') as f:
                json.dump(stats, f, indent=2)
        except Exception as e:
            print(f"Failed to save stats: {e}")


# ==============================================================================
# Quiz Engine Logic
# ==============================================================================

class QuizEngine:
    def __init__(self, questions: List[Question]):
        self.questions = questions

    def get_categories(self) -> List[str]:
        cats = sorted(list(set(q.category for q in self.questions)))
        return cats

    def get_subcategories(self, category: Optional[str] = None) -> List[str]:
        if category and category != 'all':
            return sorted(list(set(q.subcategory for q in self.questions if q.category == category)))
        return sorted(list(set(q.subcategory for q in self.questions)))

    def filter_questions(
        self,
        category: str = 'all',
        subcategory: str = 'all',
        difficulty: str = 'all',
        limit: int = 10
    ) -> List[Question]:
        pool = self.questions.copy()
        if category != 'all':
            pool = [q for q in pool if q.category.lower() == category.lower()]
        if subcategory != 'all':
            pool = [q for q in pool if q.subcategory.lower() == subcategory.lower()]
        if difficulty != 'all':
            pool = [q for q in pool if q.difficulty.lower() == difficulty.lower()]

        random.shuffle(pool)
        return pool[:limit]

    def search(self, query: str) -> List[Question]:
        q = query.strip().lower()
        if not q:
            return []
        matches = []
        for item in self.questions:
            if (q in item.question.lower() or
                q in item.topic.lower() or
                q in item.explanation.lower() or
                any(q in t.lower() for t in item.tags)):
                matches.append(item)
        return matches


# ==============================================================================
# Interactive Terminal Runner (CLI)
# ==============================================================================

class VidyaApp:
    def __init__(self):
        self.questions = load_questions()
        self.history_notes = load_history_notes()
        self.engine = QuizEngine(self.questions)

    def run_interactive(self):
        while True:
            clear_screen()
            print_banner()
            stats = StatsManager.load_stats()
            print(f"{Style.DIM}Active Database: {Style.BRIGHT_WHITE}{len(self.questions)} questions{Style.RESET} | "
                  f"{Style.BRIGHT_WHITE}{len(self.history_notes)} history eras{Style.RESET} | "
                  f"{Style.BRIGHT_YELLOW}Streak: {stats.get('currentStreak', 1)} days{Style.RESET}\n")

            print(f"{Style.BOLD}MAIN MENU:{Style.RESET}")
            print(f"  {Style.BRIGHT_YELLOW}1.{Style.RESET} {Style.BOLD}Play Solo Quiz{Style.RESET} (Custom Category, Difficulty & Length)")
            print(f"  {Style.BRIGHT_YELLOW}2.{Style.RESET} {Style.BOLD}Quick 10-Question Blitz{Style.RESET} (Instant Random Challenge)")
            print(f"  {Style.BRIGHT_YELLOW}3.{Style.RESET} {Style.BOLD}Sudden Death / Survival Mode{Style.RESET} (Keep answering until you miss)")
            print(f"  {Style.BRIGHT_YELLOW}4.{Style.RESET} {Style.BOLD}Quiz Master / Host Mode{Style.RESET} (Host multi-team rounds with live scoring)")
            print(f"  {Style.BRIGHT_YELLOW}5.{Style.RESET} {Style.BOLD}History Encyclopedia & Study Notes{Style.RESET} (World, Nepal, South Asia)")
            print(f"  {Style.BRIGHT_YELLOW}6.{Style.RESET} {Style.BOLD}Search Knowledge Bank{Style.RESET} (Instant keyword lookup)")
            print(f"  {Style.BRIGHT_YELLOW}7.{Style.RESET} {Style.BOLD}Player Profile & Stats{Style.RESET}")
            print(f"  {Style.BRIGHT_YELLOW}8.{Style.RESET} {Style.BOLD}Launch Built-in Web Server{Style.RESET} (Browser UI)")
            print(f"  {Style.BRIGHT_RED}0.{Style.RESET} Exit")
            print()

            choice = input(f"{Style.BRIGHT_CYAN}Select option (0-8): {Style.RESET}").strip()
            if choice == "1":
                self.play_custom_quiz()
            elif choice == "2":
                self.play_blitz()
            elif choice == "3":
                self.play_survival()
            elif choice == "4":
                self.host_quiz_master()
            elif choice == "5":
                self.browse_history_notes()
            elif choice == "6":
                self.search_knowledge_bank()
            elif choice == "7":
                self.show_stats()
            elif choice == "8":
                self.start_web_server()
            elif choice in ("0", "q", "exit"):
                print(f"\n{Style.BRIGHT_GREEN}धन्यवाद (Thank you for learning with Vidya)! Keep growing your knowledge.{Style.RESET}\n")
                break
            else:
                input(f"{Style.RED}Invalid option. Press Enter to continue...{Style.RESET}")

    # --------------------------------------------------------------------------
    # Quiz Modes
    # --------------------------------------------------------------------------

    def play_custom_quiz(self):
        clear_screen()
        print(f"{Style.BOLD}{Style.BRIGHT_YELLOW}=== CONFIGURE CUSTOM QUIZ ==={Style.RESET}\n")
        categories = self.engine.get_categories()
        print(f"{Style.BOLD}Select Category:{Style.RESET}")
        print("  0. All Categories")
        for i, cat in enumerate(categories, 1):
            print(f"  {i}. {cat.replace('_', ' ').title()}")
        cat_choice = input(f"\nChoice (default 0): ").strip()
        selected_cat = "all"
        if cat_choice.isdigit() and 1 <= int(cat_choice) <= len(categories):
            selected_cat = categories[int(cat_choice) - 1]

        # Difficulty
        print(f"\n{Style.BOLD}Select Difficulty:{Style.RESET}")
        print("  1. Any / Mixed")
        print("  2. Easy")
        print("  3. Medium")
        print("  4. Hard")
        diff_choice = input("Choice (default 1): ").strip()
        diff_map = {"1": "all", "2": "easy", "3": "medium", "4": "hard"}
        selected_diff = diff_map.get(diff_choice, "all")

        # Count
        count_input = input("\nNumber of questions (5-50, default 10): ").strip()
        count = int(count_input) if count_input.isdigit() and 5 <= int(count_input) <= 50 else 10

        questions = self.engine.filter_questions(category=selected_cat, difficulty=selected_diff, limit=count)
        if not questions:
            print(f"{Style.RED}No questions found matching your criteria.{Style.RESET}")
            input("Press Enter to return...")
            return

        self._execute_quiz_session(questions, mode_name="Custom Quiz", category_name=selected_cat)

    def play_blitz(self):
        questions = self.engine.filter_questions(limit=10)
        self._execute_quiz_session(questions, mode_name="10-Question Blitz", category_name="all")

    def play_survival(self):
        clear_screen()
        print(f"{Style.BOLD}{Style.BRIGHT_RED}=== SUDDEN DEATH / SURVIVAL MODE ==={Style.RESET}")
        print(f"{Style.DIM}Answer questions continuously. One single mistake ends the streak!{Style.RESET}\n")
        input(f"Press {Style.BOLD}Enter{Style.RESET} to start...")

        questions = self.questions.copy()
        random.shuffle(questions)
        streak = 0

        for q in questions:
            clear_screen()
            print(f"{Style.BRIGHT_RED}[SURVIVAL STREAK: {streak}]{Style.RESET} | Topic: {q.topic}\n")
            print(f"{Style.BOLD}{Style.BRIGHT_WHITE}{q.question}{Style.RESET}\n")

            options = q.get_options_dict()
            for key, val in options.items():
                print(f"  {Style.BRIGHT_YELLOW}{key}){Style.RESET} {val}")

            ans = input(f"\n{Style.CYAN}Your answer (A/B/C/D) or 'Q' to quit: {Style.RESET}").strip().upper()
            if ans in ('Q', 'QUIT'):
                break

            if ans == q.correct_answer.upper():
                streak += 1
                print(f"\n{Style.BRIGHT_GREEN}CORRECT! Streak is now {streak}!{Style.RESET}")
                time.sleep(1.0)
            else:
                print(f"\n{Style.BRIGHT_RED}WRONG ANSWER! The correct answer was {q.correct_answer}: {q.get_correct_text()}{Style.RESET}")
                print(f"\n{Style.DIM}Explanation: {q.explanation}{Style.RESET}")
                print(f"\n{Style.BOLD}Survival run ended with a streak of {Style.BRIGHT_YELLOW}{streak}{Style.RESET} questions!")
                StatsManager.save_quiz_result("Survival", streak + 1, streak, "all")
                input("\nPress Enter to return to menu...")
                return

        print(f"\n{Style.BRIGHT_GREEN}INCREDIBLE! You answered every question in the bank without a single mistake! Final Streak: {streak}{Style.RESET}")
        StatsManager.save_quiz_result("Survival", streak, streak, "all")
        input("\nPress Enter to return to menu...")

    def _execute_quiz_session(self, questions: List[Question], mode_name: str, category_name: str):
        clear_screen()
        print(f"{Style.BOLD}{Style.BRIGHT_YELLOW}Starting {mode_name} ({len(questions)} Questions)...{Style.RESET}\n")
        time.sleep(0.5)

        score = 0
        review_data = []

        start_time = time.time()
        for idx, q in enumerate(questions, 1):
            clear_screen()
            print(f"{Style.DIM}Question {idx} of {len(questions)} | Difficulty: {q.difficulty.title()} | {q.category.replace('_', ' ').title()}{Style.RESET}")
            print(f"{Style.BRIGHT_YELLOW}----------------------------------------------------------------------{Style.RESET}")
            print(f"{Style.BOLD}{Style.BRIGHT_WHITE}{q.question}{Style.RESET}\n")

            options = q.get_options_dict()
            for key, text in options.items():
                print(f"  {Style.BRIGHT_CYAN}{key}){Style.RESET} {text}")

            ans = ""
            while ans not in ('A', 'B', 'C', 'D', 'Q'):
                ans = input(f"\n{Style.BOLD}Enter your answer (A, B, C, D) or Q to quit: {Style.RESET}").strip().upper()

            if ans == 'Q':
                print(f"\n{Style.YELLOW}Quiz aborted by user.{Style.RESET}")
                break

            is_correct = (ans == q.correct_answer.upper())
            if is_correct:
                score += 1
                print(f"\n{Style.BRIGHT_GREEN}{Style.BOLD}✓ CORRECT!{Style.RESET}")
            else:
                print(f"\n{Style.BRIGHT_RED}{Style.BOLD}✗ INCORRECT!{Style.RESET} Correct answer: {Style.BOLD}{q.correct_answer}) {q.get_correct_text()}{Style.RESET}")

            print(f"{Style.DIM}Explanation: {q.explanation}{Style.RESET}")
            review_data.append((q, ans, is_correct))
            input(f"\n{Style.DIM}Press Enter for next question...{Style.RESET}")

        elapsed = round(time.time() - start_time, 1)
        total_q = len(review_data)
        if total_q == 0:
            return

        percentage = round((score / total_q) * 100, 1)
        StatsManager.save_quiz_result(mode_name, total_q, score, category_name)

        clear_screen()
        print(f"{Style.BRIGHT_YELLOW}======================================================================{Style.RESET}")
        print(f"{Style.BOLD}{Style.BRIGHT_GREEN}                 QUIZ SUMMARY & RESULTS{Style.RESET}")
        print(f"{Style.BRIGHT_YELLOW}======================================================================{Style.RESET}\n")
        print(f"  Score:         {Style.BOLD}{score} / {total_q}{Style.RESET} ({percentage}%)")
        print(f"  Time Taken:    {elapsed} seconds")
        print(f"  Category:      {category_name.replace('_', ' ').title()}")

        if percentage >= 90:
            print(f"\n  {Style.BRIGHT_YELLOW}Outstanding Mastery! Top-tier competitive knowledge.{Style.RESET}")
        elif percentage >= 70:
            print(f"\n  {Style.BRIGHT_GREEN}Great performance! Well above competitive exam passing bar.{Style.RESET}")
        elif percentage >= 50:
            print(f"\n  {Style.YELLOW}Good effort! Review the explanations to build stronger recall.{Style.RESET}")
        else:
            print(f"\n  {Style.RED}Keep practicing! Spend time browsing the History Encyclopedia.{Style.RESET}")

        input(f"\n{Style.BOLD}Press Enter to return to main menu...{Style.RESET}")

    # --------------------------------------------------------------------------
    # Quiz Master (Host Mode)
    # --------------------------------------------------------------------------

    def host_quiz_master(self):
        clear_screen()
        print(f"{Style.BOLD}{Style.BRIGHT_MAGENTA}=== QUIZ MASTER: LOCAL HOST & MODERATOR MODE ==={Style.RESET}")
        print(f"{Style.DIM}Host an offline quiz competition between teams with live scores!{Style.RESET}\n")

        num_teams_str = input("Enter number of competing teams (2-6, default 3): ").strip()
        num_teams = int(num_teams_str) if num_teams_str.isdigit() and 2 <= int(num_teams_str) <= 6 else 3

        teams: Dict[str, int] = {}
        for i in range(1, num_teams + 1):
            default_name = f"Team {chr(64 + i)}"
            name = input(f"Enter name for Team {i} [{default_name}]: ").strip()
            if not name:
                name = default_name
            teams[name] = 0

        round_count_str = input("\nEnter questions per round (default 5): ").strip()
        q_count = int(round_count_str) if round_count_str.isdigit() and 1 <= int(round_count_str) <= 20 else 5

        questions = self.questions.copy()
        random.shuffle(questions)
        session_questions = questions[:q_count * len(teams)]

        q_index = 0
        for r in range(1, q_count + 1):
            for team_name in teams.keys():
                if q_index >= len(session_questions):
                    break
                q = session_questions[q_index]
                q_index += 1

                clear_screen()
                print(f"{Style.BOLD}{Style.BRIGHT_MAGENTA}ROUND {r} | TURN: {Style.BRIGHT_YELLOW}{team_name.upper()}{Style.RESET}")
                print(f"{Style.DIM}Topic: {q.topic} | Subcategory: {q.subcategory}{Style.RESET}")
                print(f"{Style.BRIGHT_MAGENTA}----------------------------------------------------------------------{Style.RESET}\n")
                print(f"{Style.BOLD}{Style.BRIGHT_WHITE}{q.question}{Style.RESET}\n")

                opts = q.get_options_dict()
                for k, v in opts.items():
                    print(f"  {Style.CYAN}{k}){Style.RESET} {v}")

                print(f"\n{Style.DIM}[Host Cheat Sheet] Correct Answer: {q.correct_answer}) {q.get_correct_text()}{Style.RESET}")
                print(f"{Style.DIM}Explanation: {q.explanation}{Style.RESET}\n")

                action = input(f"{Style.BOLD}Award points to {team_name} -> [1] Correct (+10), [2] Wrong (-5), [3] Pass (0), [Q] End: {Style.RESET}").strip()
                if action == '1':
                    teams[team_name] += 10
                    print(f"{Style.GREEN}+10 points awarded to {team_name}!{Style.RESET}")
                elif action == '2':
                    teams[team_name] -= 5
                    print(f"{Style.RED}-5 points deducted from {team_name}!{Style.RESET}")
                elif action.upper() == 'Q':
                    break
                else:
                    print(f"{Style.YELLOW}Passed / No points awarded.{Style.RESET}")

                time.sleep(0.8)

        clear_screen()
        print(f"{Style.BRIGHT_YELLOW}======================================================================{Style.RESET}")
        print(f"{Style.BOLD}{Style.BRIGHT_YELLOW}                    FINAL STANDINGS & PODIUM{Style.RESET}")
        print(f"{Style.BRIGHT_YELLOW}======================================================================{Style.RESET}\n")

        sorted_teams = sorted(teams.items(), key=lambda x: x[1], reverse=True)
        medals = ["🥇 1st Place", "🥈 2nd Place", "🥉 3rd Place"]

        for rank, (team, pts) in enumerate(sorted_teams):
            medal = medals[rank] if rank < len(medals) else f"   {rank+1}th Place"
            print(f"  {medal}: {Style.BOLD}{team:<20}{Style.RESET} -> {Style.BRIGHT_CYAN}{pts} pts{Style.RESET}")

        input(f"\n{Style.BOLD}Press Enter to return to main menu...{Style.RESET}")

    # --------------------------------------------------------------------------
    # History Encyclopedia Notes
    # --------------------------------------------------------------------------

    def browse_history_notes(self):
        while True:
            clear_screen()
            print(f"{Style.BOLD}{Style.BRIGHT_YELLOW}=== HISTORICAL ENCYCLOPEDIA & LOKSEWA MASTER NOTES ==={Style.RESET}")
            print(f"{Style.DIM}Select an era to explore comprehensive facts, chronologies, and summaries:{Style.RESET}\n")

            print(f"  {Style.BRIGHT_CYAN}Regions:{Style.RESET}")
            print("  1. All Eras")
            print("  2. World History (Ancient, Medieval, Revolutions, World Wars, Cold War)")
            print("  3. Nepal History (Gopal, Kirant, Licchavi, Malla, Shah, Democratic Era)")
            print("  4. South Asian Civilizations (Indus, Maurya, Gupta, Mughals)")
            print("  0. Return to Main Menu\n")

            region_choice = input(f"{Style.BOLD}Select filter (0-4): {Style.RESET}").strip()
            if region_choice == '0':
                break

            filter_region = "all"
            if region_choice == '2':
                filter_region = "world"
            elif region_choice == '3':
                filter_region = "nepal"
            elif region_choice == '4':
                filter_region = "south_asia"

            filtered = [n for n in self.history_notes if filter_region == "all" or n.region == filter_region]
            if not filtered:
                print(f"{Style.RED}No notes found for this region.{Style.RESET}")
                time.sleep(1)
                continue

            clear_screen()
            print(f"{Style.BOLD}Select an Era to read detailed notes:{Style.RESET}\n")
            for idx, note in enumerate(filtered, 1):
                region_tag = f"[{note.region.upper()}]"
                print(f"  {Style.BRIGHT_YELLOW}{idx:2d}.{Style.RESET} {Style.BOLD}{note.title}{Style.RESET} {Style.DIM}({note.period}){Style.RESET}")

            note_choice = input(f"\nEnter number (1-{len(filtered)}) or 0 to back: ").strip()
            if not note_choice.isdigit() or int(note_choice) == 0 or int(note_choice) > len(filtered):
                continue

            selected_note = filtered[int(note_choice) - 1]
            clear_screen()
            print(f"{Style.BRIGHT_YELLOW}======================================================================{Style.RESET}")
            print(f"{Style.BOLD}{Style.BRIGHT_WHITE}{selected_note.title.upper()}{Style.RESET}")
            print(f"{Style.DIM}Period: {selected_note.period} | Region: {selected_note.region.title()}{Style.RESET}")
            print(f"{Style.BRIGHT_YELLOW}======================================================================{Style.RESET}\n")

            print(f"{Style.BRIGHT_CYAN}{Style.BOLD}नेपाली सारांश (Executive Summary):{Style.RESET}")
            print(f"  {selected_note.nepaliSummary}\n")

            print(f"{Style.BRIGHT_GREEN}{Style.BOLD}Key Milestones & Historical Facts:{Style.RESET}")
            for fact in selected_note.keyFacts:
                print(f"  • {fact}")
            print()

            if selected_note.importantFigures:
                print(f"{Style.BRIGHT_MAGENTA}{Style.BOLD}Prominent Figures & Leaders:{Style.RESET}")
                print(f"  {', '.join(selected_note.importantFigures)}\n")

            if selected_note.keyReforms:
                print(f"{Style.YELLOW}{Style.BOLD}Key Reforms, Monuments & Legacies:{Style.RESET}")
                for reform in selected_note.keyReforms:
                    print(f"  ★ {reform}")
                print()

            act = input(f"\n[1] Quiz on this era, [Enter] Back to notes list: ").strip()
            if act == '1':
                qs = [q for q in self.questions if q.subcategory.lower() == selected_note.subcategory.lower()]
                if not qs:
                    qs = [q for q in self.questions if selected_note.era.lower() in q.topic.lower() or selected_note.era.lower() in q.subcategory.lower()]
                if qs:
                    self._execute_quiz_session(qs[:10], mode_name=selected_note.title, category_name="history")
                else:
                    input(f"{Style.YELLOW}No direct questions found for this specific subcategory. Press Enter...{Style.RESET}")

    # --------------------------------------------------------------------------
    # Search Engine
    # --------------------------------------------------------------------------

    def search_knowledge_bank(self):
        clear_screen()
        print(f"{Style.BOLD}{Style.BRIGHT_CYAN}=== KNOWLEDGE BANK SEARCH ENGINE ==={Style.RESET}\n")
        query = input("Enter keyword to search (e.g., 'Mesopotamia', 'Manadeva', 'Einstein', 'Treaty', 'GDP'): ").strip()
        if not query:
            return

        matches = self.engine.search(query)
        clear_screen()
        print(f"{Style.BOLD}Found {len(matches)} question results for '{query}':{Style.RESET}\n")

        for idx, q in enumerate(matches[:15], 1):
            print(f"{Style.BRIGHT_YELLOW}{idx}. [{q.category.title()}] {q.question}{Style.RESET}")
            print(f"   Correct Answer: {Style.GREEN}{q.correct_answer}) {q.get_correct_text()}{Style.RESET}")
            print(f"   {Style.DIM}Explanation: {q.explanation}{Style.RESET}\n")

        if len(matches) > 15:
            print(f"{Style.DIM}... and {len(matches) - 15} more results.{Style.RESET}")

        input(f"\n{Style.BOLD}Press Enter to return to main menu...{Style.RESET}")

    # --------------------------------------------------------------------------
    # Player Stats
    # --------------------------------------------------------------------------

    def show_stats(self):
        clear_screen()
        stats = StatsManager.load_stats()
        print(f"{Style.BOLD}{Style.BRIGHT_YELLOW}=== PLAYER PERFORMANCE & STREAK PROFILE ==={Style.RESET}\n")
        print(f"  Total Quizzes Completed:      {Style.BOLD}{stats.get('totalQuizzesTaken', 0)}{Style.RESET}")
        print(f"  Total Questions Answered:     {Style.BOLD}{stats.get('totalQuestionsAnswered', 0)}{Style.RESET}")
        print(f"  Total Correct Answers:        {Style.BOLD}{stats.get('totalCorrectAnswers', 0)}{Style.RESET}")

        total_ans = stats.get('totalQuestionsAnswered', 0)
        correct_ans = stats.get('totalCorrectAnswers', 0)
        overall_acc = round((correct_ans / total_ans) * 100, 1) if total_ans > 0 else 0
        print(f"  Overall Accuracy:             {Style.BRIGHT_GREEN}{overall_acc}%{Style.RESET}")
        print(f"  Current Active Streak:        {Style.BRIGHT_YELLOW}{stats.get('currentStreak', 1)} days{Style.RESET}")
        print(f"  Longest Streak:               {Style.BRIGHT_CYAN}{stats.get('longestStreak', 1)} days{Style.RESET}")

        print(f"\n{Style.BOLD}Accuracy By Category:{Style.RESET}")
        cat_acc = stats.get("categoryAccuracy", {})
        if not cat_acc:
            print(f"  {Style.DIM}No category sessions recorded yet.{Style.RESET}")
        else:
            for cat, cstats in cat_acc.items():
                t = cstats.get("total", 0)
                c = cstats.get("correct", 0)
                pct = round((c / t) * 100, 1) if t > 0 else 0
                print(f"  • {cat.replace('_', ' ').title():<25}: {c}/{t} ({pct}%)")

        print(f"\n{Style.BOLD}Recent Activity (Last 5):{Style.RESET}")
        hist = stats.get("history", [])
        if not hist:
            print(f"  {Style.DIM}No recent quizzes logged.{Style.RESET}")
        else:
            for item in hist[-5:]:
                print(f"  [{item.get('date')}] {item.get('mode')} - Score: {item.get('score')} ({item.get('percentage')}%)")

        input(f"\n{Style.BOLD}Press Enter to return to main menu...{Style.RESET}")

    # --------------------------------------------------------------------------
    # Built-in Pure Python Web Server Mode
    # --------------------------------------------------------------------------

    def start_web_server(self, port: int = 8080):
        clear_screen()
        print(f"{Style.BOLD}{Style.BRIGHT_GREEN}Starting Built-in Pure Python Web Server...{Style.RESET}")
        print(f"URL: {Style.BRIGHT_CYAN}http://localhost:{port}{Style.RESET}")
        print(f"{Style.DIM}Press Ctrl+C in this terminal to stop the web server.{Style.RESET}\n")

        questions_dict = [asdict(q) for q in self.questions]
        notes_dict = [asdict(n) for n in self.history_notes]

        class VidyaHTTPHandler(BaseHTTPRequestHandler):
            def do_GET(self):
                parsed = urllib.parse.urlparse(self.path)
                path = parsed.path

                if path == "/api/questions":
                    self.send_response(200)
                    self.send_header("Content-Type", "application/json; charset=utf-8")
                    self.send_header("Access-Control-Allow-Origin", "*")
                    self.end_headers()
                    self.wfile.write(json.dumps(questions_dict).encode("utf-8"))
                    return

                elif path == "/api/notes":
                    self.send_response(200)
                    self.send_header("Content-Type", "application/json; charset=utf-8")
                    self.send_header("Access-Control-Allow-Origin", "*")
                    self.end_headers()
                    self.wfile.write(json.dumps(notes_dict).encode("utf-8"))
                    return

                # Serve Modern Embedded Web UI
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.end_headers()

                html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Vidya (विद्या) - Pure Python Edition</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body {{ background: #0b0f19; color: #f1f5f9; font-family: system-ui, -apple-system, sans-serif; }}
  </style>
</head>
<body class="min-h-screen p-4 sm:p-8 max-w-4xl mx-auto">
  <header class="mb-8 border-b border-slate-800 pb-6 flex flex-wrap items-center justify-between gap-4">
    <div>
      <div class="flex items-center space-x-3">
        <h1 class="text-3xl font-extrabold text-amber-400">विद्या Vidya</h1>
        <span class="text-xs bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full font-bold border border-emerald-500/30">100% Pure Python Server</span>
      </div>
      <p class="text-slate-400 text-xs mt-1">Full-Featured Offline Knowledge Encyclopedia & Quiz Engine</p>
    </div>
    <div class="flex gap-2 text-xs font-bold">
      <button onclick="showTab('quiz')" id="tab-quiz" class="px-4 py-2 rounded-xl bg-amber-500 text-slate-950">Quiz Player</button>
      <button onclick="showTab('notes')" id="tab-notes" class="px-4 py-2 rounded-xl bg-slate-800 text-slate-300">History Notes</button>
      <button onclick="showTab('stats')" id="tab-stats" class="px-4 py-2 rounded-xl bg-slate-800 text-slate-300">Database Info</button>
    </div>
  </header>

  <main id="app">
    <!-- Quiz Container -->
    <div id="view-quiz" class="space-y-6">
      <div id="quiz-setup" class="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
        <h2 class="text-lg font-bold text-white">Start a Quiz Challenge</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label class="block text-slate-400 mb-1">Category</label>
            <select id="sel-cat" class="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white">
              <option value="all">All Categories</option>
              <option value="history">History & Civilizations</option>
              <option value="science_tech">Science & Technology</option>
              <option value="economics_business">Economics & Business</option>
              <option value="geography">Geography</option>
            </select>
          </div>
          <div>
            <label class="block text-slate-400 mb-1">Difficulty</label>
            <select id="sel-diff" class="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white">
              <option value="all">Any Difficulty</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
          <div>
            <label class="block text-slate-400 mb-1">Questions</label>
            <select id="sel-count" class="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white">
              <option value="5">5 Questions</option>
              <option value="10" selected>10 Questions</option>
              <option value="20">20 Questions</option>
            </select>
          </div>
        </div>
        <button onclick="startQuiz()" class="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 rounded-xl transition-all">Start Quiz Session</button>
      </div>

      <div id="quiz-active" class="hidden bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-6">
        <div class="flex justify-between text-xs text-slate-400">
          <span id="q-progress">Question 1 of 10</span>
          <span id="q-score" class="font-bold text-amber-400">Score: 0</span>
        </div>
        <h3 id="q-text" class="text-lg font-bold text-white leading-snug"></h3>
        <div id="q-options" class="grid grid-cols-1 gap-2.5"></div>
        <div id="q-feedback" class="hidden p-4 rounded-xl text-xs space-y-2"></div>
        <button id="btn-next" onclick="nextQuestion()" class="hidden w-full bg-slate-800 hover:bg-slate-700 font-bold py-2.5 rounded-xl text-xs text-white">Next Question →</button>
      </div>
    </div>

    <!-- Notes Container -->
    <div id="view-notes" class="hidden space-y-4">
      <h2 class="text-lg font-bold text-white mb-2">History Encyclopedia Notes ({len(notes_dict)} Eras)</h2>
      <div class="grid grid-cols-1 gap-3">
        {''.join([f'''
        <div class="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2">
          <div class="flex justify-between items-center text-xs">
            <span class="bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded font-bold uppercase">{n.region}</span>
            <span class="text-slate-400">{n.period}</span>
          </div>
          <h3 class="text-base font-bold text-white">{n.title}</h3>
          <p class="text-xs text-amber-200/90 leading-relaxed bg-slate-800/50 p-3 rounded-xl">{n.nepaliSummary}</p>
          <ul class="text-xs text-slate-300 space-y-1 pt-1">
            {''.join([f'<li class="flex items-start"><span class="text-amber-400 mr-2">•</span>{fact}</li>' for fact in n.keyFacts[:3]])}
          </ul>
        </div>
        ''' for n in self.history_notes])}
      </div>
    </div>

    <!-- Stats Container -->
    <div id="view-stats" class="hidden bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
      <h2 class="text-lg font-bold text-white">Vidya Python System Info</h2>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div class="p-4 bg-slate-800/50 rounded-xl">
          <div class="text-2xl font-bold text-amber-400">{len(self.questions)}</div>
          <div class="text-xs text-slate-400 mt-1">Questions Bank</div>
        </div>
        <div class="p-4 bg-slate-800/50 rounded-xl">
          <div class="text-2xl font-bold text-cyan-400">{len(self.history_notes)}</div>
          <div class="text-xs text-slate-400 mt-1">History Eras</div>
        </div>
        <div class="p-4 bg-slate-800/50 rounded-xl">
          <div class="text-2xl font-bold text-emerald-400">100%</div>
          <div class="text-xs text-slate-400 mt-1">Pure Python</div>
        </div>
        <div class="p-4 bg-slate-800/50 rounded-xl">
          <div class="text-2xl font-bold text-purple-400">Zero</div>
          <div class="text-xs text-slate-400 mt-1">Pip Deps</div>
        </div>
      </div>
    </div>
  </main>

  <script>
    const allQuestions = {json.dumps(questions_dict)};
    let currentQuiz = [];
    let currentIndex = 0;
    let score = 0;

    function showTab(tab) {{
      ['quiz', 'notes', 'stats'].forEach(t => {{
        document.getElementById('view-' + t).classList.toggle('hidden', t !== tab);
        const btn = document.getElementById('tab-' + t);
        if (t === tab) {{
          btn.className = 'px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold';
        }} else {{
          btn.className = 'px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold';
        }}
      }});
    }}

    function startQuiz() {{
      const cat = document.getElementById('sel-cat').value;
      const diff = document.getElementById('sel-diff').value;
      const count = parseInt(document.getElementById('sel-count').value);

      let pool = allQuestions.filter(q => {{
        const matchCat = (cat === 'all' || q.category === cat);
        const matchDiff = (diff === 'all' || q.difficulty === diff);
        return matchCat && matchDiff;
      }});

      if (pool.length === 0) pool = allQuestions;
      pool.sort(() => Math.random() - 0.5);
      currentQuiz = pool.slice(0, count);
      currentIndex = 0;
      score = 0;

      document.getElementById('quiz-setup').classList.add('hidden');
      document.getElementById('quiz-active').classList.remove('hidden');
      renderQuestion();
    }}

    function renderQuestion() {{
      const q = currentQuiz[currentIndex];
      document.getElementById('q-progress').innerText = `Question ${{currentIndex + 1}} of ${{currentQuiz.length}} | ${{q.category.toUpperCase()}}`;
      document.getElementById('q-score').innerText = `Score: ${{score}}`;
      document.getElementById('q-text').innerText = q.question;

      const optsDiv = document.getElementById('q-options');
      optsDiv.innerHTML = '';
      document.getElementById('q-feedback').classList.add('hidden');
      document.getElementById('btn-next').classList.add('hidden');

      const options = [
        {{ key: 'A', text: q.option_a }},
        {{ key: 'B', text: q.option_b }},
        {{ key: 'C', text: q.option_c }},
        {{ key: 'D', text: q.option_d }}
      ];

      options.forEach(opt => {{
        const btn = document.createElement('button');
        btn.className = 'w-full text-left p-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 text-xs font-semibold flex items-center gap-3 transition-all';
        btn.innerHTML = `<span class="w-6 h-6 rounded-lg bg-slate-700 flex items-center justify-center font-bold text-amber-400">${{opt.key}}</span> ${{opt.text}}`;
        btn.onclick = () => selectAnswer(opt.key, btn);
        optsDiv.appendChild(btn);
      }});
    }}

    function selectAnswer(selectedKey, btnElement) {{
      const q = currentQuiz[currentIndex];
      const correctKey = q.correct_answer.toUpperCase();
      const isCorrect = (selectedKey === correctKey);

      // Disable buttons
      const buttons = document.querySelectorAll('#q-options button');
      buttons.forEach(b => b.disabled = true);

      if (isCorrect) {{
        score++;
        btnElement.classList.remove('bg-slate-800/80', 'border-slate-700/60');
        btnElement.classList.add('bg-emerald-500/20', 'border-emerald-500', 'text-emerald-300');
      }} else {{
        btnElement.classList.remove('bg-slate-800/80', 'border-slate-700/60');
        btnElement.classList.add('bg-red-500/20', 'border-red-500', 'text-red-300');
        buttons.forEach(b => {{
          if (b.innerText.startsWith(correctKey)) {{
            b.classList.add('bg-emerald-500/20', 'border-emerald-500', 'text-emerald-300');
          }}
        }});
      }}

      document.getElementById('q-score').innerText = `Score: ${{score}}`;

      const fb = document.getElementById('q-feedback');
      fb.classList.remove('hidden');
      fb.className = isCorrect ? 'p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-xs' : 'p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-xs';
      fb.innerHTML = `<strong>${{isCorrect ? '✓ Correct!' : '✗ Incorrect!'}}</strong> ${{q.explanation}}`;

      document.getElementById('btn-next').classList.remove('hidden');
    }}

    function nextQuestion() {{
      currentIndex++;
      if (currentIndex < currentQuiz.length) {{
        renderQuestion();
      }} else {{
        // Quiz completed
        const pct = Math.round((score / currentQuiz.length) * 100);
        document.getElementById('quiz-active').innerHTML = `
          <div class="text-center py-8 space-y-4">
            <h3 class="text-2xl font-bold text-amber-400">Quiz Completed!</h3>
            <p class="text-slate-300">You scored <strong>${{score}} out of ${{currentQuiz.length}}</strong> (${{pct}}%)</p>
            <button onclick="resetQuiz()" class="px-6 py-2.5 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs">Play Another Round</button>
          </div>
        `;
      }}
    }}

    function resetQuiz() {{
      document.getElementById('quiz-active').classList.add('hidden');
      document.getElementById('quiz-setup').classList.remove('hidden');
    }}
  </script>
</body>
</html>"""
                self.wfile.write(html.encode("utf-8"))

        httpd = HTTPServer(("0.0.0.0", port), VidyaHTTPHandler)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print(f"\n{Style.YELLOW}Web server stopped.{Style.RESET}")
            httpd.server_close()


# ==============================================================================
# CLI Entry Point
# ==============================================================================

def main():
    parser = argparse.ArgumentParser(description="Vidya (विद्या) - Pure Python Knowledge Encyclopedia & Quiz Engine")
    parser.add_argument("--blitz", action="store_true", help="Instantly launch a 10-question random blitz")
    parser.add_argument("--survival", action="store_true", help="Launch sudden death survival mode")
    parser.add_argument("--host", action="store_true", help="Launch Quiz Master local host mode")
    parser.add_argument("--notes", action="store_true", help="Launch History Encyclopedia Notes reader")
    parser.add_argument("--search", type=str, help="Search the knowledge bank for a keyword")
    parser.add_argument("--web", action="store_true", help="Start the built-in pure Python web server")
    parser.add_argument("--port", type=int, default=8080, help="Port for the web server (default: 8080)")

    args = parser.parse_args()
    app = VidyaApp()

    if args.web:
        app.start_web_server(port=args.port)
    elif args.blitz:
        app.play_blitz()
    elif args.survival:
        app.play_survival()
    elif args.host:
        app.host_quiz_master()
    elif args.notes:
        app.browse_history_notes()
    elif args.search:
        matches = app.engine.search(args.search)
        print(f"\nFound {len(matches)} matches for '{args.search}':\n")
        for idx, q in enumerate(matches, 1):
            print(f"{idx}. {q.question}")
            print(f"   Answer: {q.correct_answer}) {q.get_correct_text()}")
            print(f"   Explanation: {q.explanation}\n")
    else:
        app.run_interactive()


if __name__ == "__main__":
    main()
