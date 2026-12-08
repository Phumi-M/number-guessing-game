import sqlite3
from datetime import datetime

DATABASE = "game.db"


def get_connection():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():

    connection = get_connection()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS game_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            secret_number INTEGER NOT NULL,
            attempts INTEGER NOT NULL,
            result TEXT NOT NULL,
            played_at TEXT NOT NULL
        )
    """)

    connection.commit()
    connection.close()


def save_game(secret_number, attempts):

    connection = get_connection()

    connection.execute("""
        INSERT INTO game_history
        (secret_number, attempts, result, played_at)
        VALUES (?, ?, ?, ?)
    """, (
        secret_number,
        attempts,
        "Won",
        datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    ))

    connection.commit()
    connection.close()


def get_game_history():

    connection = get_connection()

    games = connection.execute("""
        SELECT * FROM game_history
        ORDER BY id DESC
    """).fetchall()

    connection.close()

    return [dict(game) for game in games]