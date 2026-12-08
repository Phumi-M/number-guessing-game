import os

from flask import Flask, jsonify, render_template, request, session
from game_logic import NumberGuessingGame
from database import initialize_database, save_game, get_game_history

app = Flask(__name__)
app.secret_key = os.environ.get(
    "SECRET_KEY",
    "development-secret-key-change-before-deployment",
)
initialize_database()


def get_current_game():
    """Retrieve or create the current visitor's game."""
    if "secret_number" not in session:
        game = NumberGuessingGame()
        session["secret_number"] = game.secret_number
        session["attempts"] = 0
        session["game_over"] = False

    game = NumberGuessingGame()
    game.secret_number = session["secret_number"]
    game.attempts = session["attempts"]
    game.game_over = session["game_over"]
    return game


def sync_session_from_game(game):
    session["secret_number"] = game.secret_number
    session["attempts"] = game.attempts
    session["game_over"] = game.game_over


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/game", methods=["GET"])
def get_game():
    game = get_current_game()
    return jsonify({
        "success": True,
        "min_number": game.min_number,
        "max_number": game.max_number,
        "attempts": game.attempts,
        "game_over": game.game_over,
    })


@app.route("/api/guess", methods=["POST"])
def submit_guess():
    data = request.get_json(silent=True) or {}
    guess = data.get("guess")
    if isinstance(guess, bool) or not isinstance(guess, int):
        return jsonify({
            "success": False,
            "message": "Please provide a valid whole number.",
        }), 400

    game = get_current_game()
    result = game.make_guess(guess)
    if not result["success"]:
        return jsonify(result), 400

    sync_session_from_game(game)

    if result.get("correct"):
        save_game(
            result["secret_number"],
            result["attempts"],
        )

    return jsonify(result)


@app.route("/api/history", methods=["GET"])
def game_history():
    history = get_game_history()
    return jsonify({
        "success": True,
        "total_games": len(history),
        "history": history,
    })


@app.route("/api/reset", methods=["POST"])
def reset_game():
    game = get_current_game()
    result = game.reset_game()
    sync_session_from_game(game)
    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True, port=5000)