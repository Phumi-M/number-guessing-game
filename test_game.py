from game_logic import NumberGuessingGame

game = NumberGuessingGame()

print("NUMBER GUESSING GAME")
print("Guess a number between 1 and 100!")

while not game.game_over:

    try:
        guess = int(input("Enter your guess: "))

        result = game.make_guess(guess)

        print(result["message"])

        if result.get("correct"):
            print(f"You won in {result['attempts']} attempts!")

    except ValueError:
        print("Please enter a valid whole number.")