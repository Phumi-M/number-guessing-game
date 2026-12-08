# Number Guessing Game

![Number Guessing Game interface](assets/screenshot.png)

A Python-powered interactive Number Guessing Game built with Flask, JavaScript, HTML, CSS and SQLite.

Challenge yourself to find a randomly generated number between 1 and 100. Receive instant feedback, track your attempts and review your previous wins.

## Overview

The Number Guessing Game is a web-based application developed as part of my Python Development internship.

The application combines Python backend logic with an interactive frontend, REST API communication and SQLite database integration.

## Features

- **Random Number Generation:** Generates a random number between 1 and 100.
- **Interactive Gameplay:** Submit guesses through a simple web interface.
- **Instant Feedback:** Receive higher, lower and correct guess notifications.
- **Attempt Tracking:** Keeps track of the number of guesses made.
- **Game Statistics:** Displays total wins and best score.
- **Game History:** Saves completed game results in an SQLite database.
- **Individual Game Sessions:** Maintains separate game states for visitors.
- **Responsive Design:** Optimised for desktop, tablet and mobile devices.
- **Game Reset:** Start a new challenge whenever you want.

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Game logic and backend development |
| Flask | Web framework and REST API |
| SQLite | Database integration |
| HTML5 | Frontend structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend interactivity |
| Git & GitHub | Version control |

## Project Structure

```text
number-guessing-game/
│
├── app.py
├── game_logic.py
├── database.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       └── script.js
│
└── game.db
```

## Getting Started

Follow these instructions to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/Phumi-M/number-guessing-game.git
```

### 2. Navigate to the project directory

```bash
cd number-guessing-game
```

### 3. Create a virtual environment

```bash
python -m venv .venv
```

### 4. Activate the virtual environment

**Windows PowerShell:**

```powershell
.\.venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```bash
python -m pip install -r requirements.txt
```

### 6. Start the application

```bash
python app.py
```

### 7. Open the application

Navigate to:

```text
http://127.0.0.1:5000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Serves the game interface |
| GET | `/api/game` | Retrieves current game information |
| POST | `/api/guess` | Submits a number guess |
| POST | `/api/reset` | Starts a new game |
| GET | `/api/history` | Retrieves completed games |

### Example API Request

**POST `/api/guess`**

```json
{
    "guess": 50
}
```

The API returns feedback indicating whether the guess is too high, too low or correct.

## Database

The application uses SQLite to store completed game records.

The `game_history` table stores:

- Game ID
- Secret number
- Number of attempts
- Game result
- Date and time played

## Learning Outcomes

Through this project, I gained practical experience in:

- Python programming and object-oriented programming.
- Random number generation and conditional logic.
- Building REST APIs with Flask.
- Handling HTTP requests and JSON responses.
- Integrating SQLite databases.
- Connecting frontend JavaScript to backend APIs.
- Implementing input validation and error handling.
- Creating responsive user interfaces.
- Managing source code with Git and GitHub.

## Future Improvements

- Difficulty levels (Easy, Medium and Hard).
- Global leaderboard.
- Player profiles and authentication.
- Persistent production database.
- Enhanced game animations and sound effects.

## Author

**Phumzile Precious Mkhabela**

Software Developer | Python & Backend Development

- GitHub: [Phumi-M](https://github.com/Phumi-M)
- LinkedIn: [Phumzile Mkhabela](https://www.linkedin.com/in/phumzile-mkhabela-13a425421/)

---

*Developed as part of my Python Development internship.*