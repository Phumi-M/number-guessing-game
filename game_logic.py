import random


class NumberGuessingGame:

    def __init__(self, min_number=1, max_number=100):
        self.min_number = min_number
        self.max_number = max_number
        self.secret_number = random.randint(min_number, max_number)
        self.attempts = 0
        self.game_over = False

    def make_guess(self, guess):

        if self.game_over:
            return {
                "success": False,
                "message": "Game is already over."
            }

        if not isinstance(guess, int):
            return {
                "success": False,
                "message": "Please enter a valid number."
            }

        if guess < self.min_number or guess > self.max_number:
            return {
                "success": False,
                "message": f"Enter a number between {self.min_number} and {self.max_number}."
            }

        self.attempts += 1

        if guess < self.secret_number:
            return {
                "success": True,
                "correct": False,
                "message": "Too low! Try a higher number.",
                "attempts": self.attempts
            }

        elif guess > self.secret_number:
            return {
                "success": True,
                "correct": False,
                "message": "Too high! Try a lower number.",
                "attempts": self.attempts
            }

        else:
            self.game_over = True

            return {
                "success": True,
                "correct": True,
                "message": "Congratulations! You guessed the correct number!",
                "attempts": self.attempts,
                "secret_number": self.secret_number
            }

    def reset_game(self):
        self.secret_number = random.randint(
            self.min_number,
            self.max_number
        )
        self.attempts = 0
        self.game_over = False

        return {
            "success": True,
            "message": "A new game has started!"
        }