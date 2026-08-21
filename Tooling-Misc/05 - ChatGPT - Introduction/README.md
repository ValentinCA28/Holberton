# ChatGPT - Introduction

> Holberton · projet #3156 · **Foundations v2.1 - Part 2**  
> https://intranet.hbtn.io/projects/3156

## Enhancing Code Quality and Efficiency with ChatGPT


![DALL·E 2024-04-25 13.28.37 - A futuristic humanoid robot sitting at a desk with multiple computer screens displaying flowing lines of code. The robot has a sleek, metallic surface.png](assets/fa85b3a428f487288f9d767e688abb5432aa826d.png)

##### Welcome to a specialized module of our IT curriculum where we explore innovative ways to integrate artificial intelligence into everyday coding practices.

This project focuses on two pivotal aspects of software development: **debugging** and **automation**.
By engaging with these tasks, you'll learn how to harness the capabilities of ChatGPT to not only **identify and resolve errors** more efficiently but also to **automate repetitive coding tasks**, thereby increasing your productivity and improving the quality of your code.

**Objectives**

* **Debugging**: Understand the practical use of AI in identifying and solving coding errors. You will use ChatGPT to diagnose and correct bugs in provided code samples across multiple programming languages. This will enhance your problem-solving skills and understanding of common programming pitfalls in a diverse set of coding environments.
* **Automation**: Learn how to automate mundane and repetitive coding tasks with the assistance of ChatGPT. This involves generating boilerplate code, documentation, and even basic unit tests, freeing up time to focus on more complex and creative aspects of software development.

**Outcomes**

* **Enhanced Debugging Skills**: Gain confidence in troubleshooting and refining code, with an ability to articulate problems clearly and implement AI-driven solutions effectively.
* **Automation Proficiency**: Develop skills to leverage AI for automating coding tasks, leading to more structured and error-free code.

Through this project, you will engage in hands-on activities that reflect real-world scenarios, pushing the boundaries of traditional coding methods with AI integration.
This approach not only prepares you for future technological advancements but also equips you with skills that are increasingly in demand in the tech industry. Get ready to transform the way you code by making it smarter, faster, and more efficient!

#### Remember to test, verify, and critically evaluate the information provided by ChatGPT. Don't hesitate to question or double-check the responses to ensure their accuracy and relevance to your needs.


---

## Tasks

### 0. Debugging - Python Factorial

**Objective:** Use ChatGPT to identify and correct errors in code samples.

```
$ cat factorial.py
#!/usr/bin/python3
import sys

def factorial(n):
    result = 1
    while n > 1:
        result *= n
    return result

f = factorial(int(sys.argv[1]))
print(f)

$ ./factorial.py 2
^CTraceback (most recent call last):
  File "/private/tmp/factorial.py", line 9, in <module>
    factorial(int(sys.argv[1]))
  File "/private/tmp/factorial.py", line 5, in factorial
    while n > 1:
          ^^^^^
KeyboardInterrupt
```

You can download the code [here](https://github.com/hs-hq-service/3156/blob/main/factorial.py).

Fix the code, it should print the factorial of the argument.

**Repo:**

-   GitHub repository: `holbertonschool-chatgpt-introduction`
-   Directory: `debugging`
-   File: `factorial.py`

**💡 Solution — `factorial.py`**

```python
#!/usr/bin/python3
import sys

def factorial(n):
    if n < 0:
        print("Error: negative number", file=sys.stderr)
        sys.exit(1)
    result = 1
    while n > 1:
        result *= n
        n -= 1
    return result

if __name__ == "__main__":
    try:
        n = int(sys.argv[1])
        print(factorial(n))
    except (IndexError, ValueError):
        print("Usage: ./factorial.py <positive integer>", file=sys.stderr)
        sys.exit(1)
```
### 1. Debugging - Python Arguments

**Objective:** Use ChatGPT to identify and correct errors in code samples.

```
$ cat print_arguments.py
#!/usr/bin/python3
import sys

for i in range(len(sys.argv)):
    print(sys.argv[i])
		
$ ./print_arguments.py 1 2 3
print_arguments.py
1
2
3
```

You can download the code [here](https://github.com/hs-hq-service/3156/blob/main/print_arguments.py).

Fix the code, it should print only the arguments without the python file name.

**Repo:**

-   GitHub repository: `holbertonschool-chatgpt-introduction`
-   Directory: `debugging`
-   File: `print_arguments.py`

**💡 Solution — `print_arguments.py`**

```python
#!/usr/bin/python3
"""
Print all command-line arguments passed to the script.
"""
import sys


def main() -> None:
    """Print each argument on a new line."""
    for arg in sys.argv[1:]:
        print(arg)


if __name__ == "__main__":
    main()
```
### 2. Debugging - HTML / Javascript

**Objective:** Use ChatGPT to identify and correct errors in code samples.

```
$ cat change_background.html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Change Background Color</title>
<style>
    body {
        font-family: Arial, sans-serif;
        text-align: center;
        padding-top: 50px;
    }
    button {
        padding: 10px 20px;
        font-size: 16px;
        cursor: pointer;
    }
</style>
</head>
<body>

<h2>Click the button to change the background color</h2>

<button id="colorButon">Change Color</button>

<script>
    document.getElementById("colorButton").addEventListener("click", function() {
        changeBackgroundColor();
    });

    function changeBackgroundColor() {
        // Generate a random color
        var randomColor = "#" + Math.floor(Math.random()*16777215).toString(16);
        // Change the background color of the body
        document.body.style.backgroundColor = randomColor;
    }
</script>

</body>
</html>
```

You can download the code [here](https://github.com/hs-hq-service/3156/blob/main/change_background.html).
[This](https://onecompiler.com/html/) editor can be use to test your code.

Fix the code, it should change the background color when you click on the button.

**Repo:**

-   GitHub repository: `holbertonschool-chatgpt-introduction`
-   Directory: `debugging`
-   File: `change_background.html`

**💡 Solution — `change_background.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Change Background Color</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            text-align: center;
            padding-top: 50px;
            margin: 0;
            min-height: 100vh;
            transition: background-color 0.4s ease;
        }
        button {
            padding: 12px 28px;
            font-size: 18px;
            cursor: pointer;
            border: none;
            border-radius: 6px;
            background-color: #4CAF50;
            color: white;
        }
        button:hover {
            background-color: #45a049;
        }
        h1 {
            margin-bottom: 40px;
        }
    </style>
</head>
<body>

    <h1>Click the button to change the background color</h1>
    <button id="colorButton">Change Color</button>

    <script>
        document.getElementById("colorButton").addEventListener("click", function() {
            // Generate random hex color
            const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
            document.body.style.backgroundColor = randomColor;
        });
    </script>

</body>
</html>
```
### 3. Debugging - Python Mines

**Objective:** Use ChatGPT to identify and correct errors in code samples.

**Game Overview**: Minesweeper is a puzzle game where the player must clear a field of hidden "mines" without detonating any of them, using clues about the number of neighboring mines in each field.

```
$ cat mines.py
#!/usr/bin/python3
import random
import os

def clear_screen():
    os.system('cls' if os.name == 'nt' else 'clear')

class Minesweeper:
    def __init__(self, width=10, height=10, mines=10):
        self.width = width
        self.height = height
        self.mines = set(random.sample(range(width * height), mines))
        self.field = [[' ' for _ in range(width)] for _ in range(height)]
        self.revealed = [[False for _ in range(width)] for _ in range(height)]

    def print_board(self, reveal=False):
        clear_screen()
        print('  ' + ' '.join(str(i) for i in range(self.width)))
        for y in range(self.height):
            print(y, end=' ')
            for x in range(self.width):
                if reveal or self.revealed[y][x]:
                    if (y * self.width + x) in self.mines:
                        print('*', end=' ')
                    else:
                        count = self.count_mines_nearby(x, y)
                        print(count if count > 0 else ' ', end=' ')
                else:
                    print('.', end=' ')
            print()

    def count_mines_nearby(self, x, y):
        count = 0
        for dx in [-1, 0, 1]:
            for dy in [-1, 0, 1]:
                nx, ny = x + dx, y + dy
                if 0 <= nx < self.width and 0 <= ny < self.height:
                    if (ny * self.width + nx) in self.mines:
                        count += 1
        return count

    def reveal(self, x, y):
        if (y * self.width + x) in self.mines:
            return False
        self.revealed[y][x] = True
        if self.count_mines_nearby(x, y) == 0:
            for dx in [-1, 0, 1]:
                for dy in [-1, 0, 1]:
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < self.width and 0 <= ny < self.height and not self.revealed[ny][nx]:
                        self.reveal(nx, ny)
        return True

    def play(self):
        while True:
            self.print_board()
            try:
                x = int(input("Enter x coordinate: "))
                y = int(input("Enter y coordinate: "))
                if not self.reveal(x, y):
                    self.print_board(reveal=True)
                    print("Game Over! You hit a mine.")
                    break
            except ValueError:
                print("Invalid input. Please enter numbers only.")

if __name__ == "__main__":
    game = Minesweeper()
    game.play()
```

You can download the code [here](https://github.com/hs-hq-service/3156/blob/main/mines.py).

Fix the code, implement a mechanism to detect when all non-mine cells have been revealed, thus winning the game.

```
$ ./mines.py
0 1 2 3 4 5 6 7 8 9
1
2
3
4
5
6
7
8
9
...
...
0 1 2 3 4 5 6 7 8 9
0
1       1 1 1   1 1 1
2 1 1 1 1 . 1   2 . 2
3 2 . 2 1 1 1   2 . 2
4 2 . 3 1       1 1 1
5 1 2 . 1
6 1 2 2 3 2 1
7 . 1 1 . . 1
8 1 1 2 3 3 1
9     1 . 1
Congratulations! You've won the game.
```

**Repo:**

-   GitHub repository: `holbertonschool-chatgpt-introduction`
-   Directory: `debugging`
-   File: `mines.py`

**💡 Solution — `mines.py`**

```python
#!/usr/bin/python3
import random
import os


def clear_screen():
    os.system('cls' if os.name == 'nt' else 'clear')


class Minesweeper:
    def __init__(self, width=10, height=10, mines=10):
        self.width = width
        self.height = height
        self.total_cells = width * height
        self.mine_count = mines

        # Pick unique mine positions
        self.mines = set(random.sample(range(self.total_cells), mines))

        self.field = [[' ' for _ in range(width)] for _ in range(height)]
        self.revealed = [[False for _ in range(width)] for _ in range(height)]

        # Precompute numbers (optional but makes printing faster)
        self._precompute_numbers()

    def _precompute_numbers(self):
        """Calculate number for every non-mine cell once at start"""
        for y in range(self.height):
            for x in range(self.width):
                if (y * self.width + x) not in self.mines:
                    self.field[y][x] = self._count_mines_nearby(x, y)

    def _count_mines_nearby(self, x, y):
        count = 0
        for dx in [-1, 0, 1]:
            for dy in [-1, 0, 1]:
                if dx == 0 and dy == 0:
                    continue
                nx, ny = x + dx, y + dy
                if 0 <= nx < self.width and 0 <= ny < self.height:
                    if (ny * self.width + nx) in self.mines:
                        count += 1
        return count

    def print_board(self, reveal_all=False):
        clear_screen()
        # Header
        print('   ' + ' '.join(f'{i:2}' for i in range(self.width)))
        for y in range(self.height):
            print(f'{y:2} ', end='')
            for x in range(self.width):
                pos = y * self.width + x
                if reveal_all or self.revealed[y][x]:
                    if pos in self.mines:
                        print(' *', end=' ')
                    else:
                        num = self.field[y][x]
                        print(f' {num}' if num > 0 else '  ', end=' ')
                else:
                    print(' .', end=' ')
            print()
        print()

    def reveal(self, x, y):
        if not (0 <= x < self.width and 0 <= y < self.height):
            return True  # ignore invalid, but don't lose

        pos = y * self.width + x

        if pos in self.mines:
            return False  # lose

        if self.revealed[y][x]:
            return True

        self.revealed[y][x] = True

        # Flood fill if empty
        if self.field[y][x] == 0:
            for dx in [-1, 0, 1]:
                for dy in [-1, 0, 1]:
                    if dx == 0 and dy == 0:
                        continue
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < self.width and 0 <= ny < self.height:
                        self.reveal(nx, ny)

        return True

    def has_won(self):
        """Win = all non-mine cells are revealed"""
        revealed_count = sum(sum(row) for row in self.revealed)
        return revealed_count == (self.total_cells - self.mine_count)

    def play(self):
        while True:
            self.print_board()

            if self.has_won():
                self.print_board(reveal_all=True)
                print("Congratulations! You've won the game!")
                break

            try:
                inp = input("Enter x y (e.g. 3 4): ").strip()
                if not inp:
                    continue
                parts = inp.split()
                if len(parts) != 2:
                    print("Please enter two numbers: x y")
                    continue
                x = int(parts[0])
                y = int(parts[1])

                if not self.reveal(x, y):
                    self.print_board(reveal_all=True)
                    print("Game Over! You hit a mine.")
                    break

            except ValueError:
                print("Invalid input. Use numbers only (example: 5 2)")
            except KeyboardInterrupt:
                print("\nGame aborted.")
                break


if __name__ == "__main__":
    # You can change difficulty here
    game = Minesweeper(width=10, height=10, mines=12)
    game.play()
```
### 4. Documentation - Python Factorial

**Objective:** Use ChatGPT to document the code

```
$ cat factorial_recursive.py
#!/usr/bin/python3
import sys

def factorial(n):
		if n == 0:
        return 1
    else:
        return n * factorial(n-1)

f = factorial(int(sys.argv[1]))
print(f)

$ ./factorial_recursive.py 4
24
```

You can download the code [here](https://github.com/hs-hq-service/3156/blob/main/factorial_recursive.py).

Add the comments to this code.
You should have 3 sections: function description, parameters and returns.

**Repo:**

-   GitHub repository: `holbertonschool-chatgpt-introduction`
-   Directory: `debugging`
-   File: `factorial_recursive.py`

**💡 Solution — `factorial_recursive.py`**

```python
#!/usr/bin/python3
"""
Recursive factorial calculator

This script computes the factorial of a non-negative integer
provided as a command-line argument.

Usage:
    ./factorial_recursive.py N

Example:
    ./factorial_recursive.py 5
    → 120
"""

import sys


def factorial(n):
    """
    Calculate the factorial of a non-negative integer using recursion.

    Function description:
        The factorial of a non-negative integer n (denoted n!) is the product
        of all positive integers less than or equal to n.
        By definition: 0! = 1
        This implementation uses recursion: n! = n × (n-1)!

    Parameters:
        n (int): A non-negative integer for which to compute the factorial.

    Returns:
        int: The factorial of n (n!)

    Note:
        - Very large values of n will cause a RecursionError due to Python's
          recursion depth limit (usually ~1000).
        - Negative numbers are not handled and will cause infinite recursion.
    """
    if n == 0:
        return 1
    else:
        return n * factorial(n - 1)


if __name__ == "__main__":
    # Check if exactly one argument was provided (besides script name)
    if len(sys.argv) != 2:
        print("Usage: ./factorial_recursive.py N")
        print("  where N is a non-negative integer")
        sys.exit(1)

    try:
        number = int(sys.argv[1])
        if number < 0:
            print("Error: Please provide a non-negative integer")
            sys.exit(1)

        result = factorial(number)
        print(result)

    except ValueError:
        print("Error: Argument must be an integer")
        sys.exit(1)
    except RecursionError:
        print("Error: Number too large — recursion limit exceeded")
        sys.exit(1)
```
### 5. Error Handling - Python Checkbook

**Objective:** Use ChatGPT to document the code

```
$ cat checkbook.py
class Checkbook:
    def __init__(self):
        self.balance = 0.0

    def deposit(self, amount):
        self.balance += amount
        print("Deposited ${:.2f}".format(amount))
        print("Current Balance: ${:.2f}".format(self.balance))

    def withdraw(self, amount):
        if amount > self.balance:
            print("Insufficient funds to complete the withdrawal.")
        else:
            self.balance -= amount
            print("Withdrew ${:.2f}".format(amount))
            print("Current Balance: ${:.2f}".format(self.balance))

    def get_balance(self):
        print("Current Balance: ${:.2f}".format(self.balance))

def main():
    cb = Checkbook()
    while True:
        action = input("What would you like to do? (deposit, withdraw, balance, exit): ")
        if action.lower() == 'exit':
            break
        elif action.lower() == 'deposit':
            amount = float(input("Enter the amount to deposit: $"))
            cb.deposit(amount)
        elif action.lower() == 'withdraw':
            amount = float(input("Enter the amount to withdraw: $"))
            cb.withdraw(amount)
        elif action.lower() == 'balance':
            cb.get_balance()
        else:
            print("Invalid command. Please try again.")

if __name__ == "__main__":
    main()
```

You can download the code [here](https://github.com/hs-hq-service/3156/blob/main/checkbook.py).

Fix the code, to prevent the program from crashing due to invalid input (e.g., non-numeric values), add error handling mechanisms.

```
$ ./checkbook.py
What would you like to do? (deposit, withdraw, balance, exit): deposit
Enter the amount to deposit: $test
Traceback (most recent call last):
  File "/private/tmp/3156/checkbook.py", line 39, in <module>
    main()
  File "/private/tmp/3156/checkbook.py", line 28, in main
    amount = float(input("Enter the amount to deposit: $"))
             ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
ValueError: could not convert string to float: 'test'
```

**Repo:**

-   GitHub repository: `holbertonschool-chatgpt-introduction`
-   Directory: `debugging`
-   File: `checkbook.py`

**💡 Solution — `checkbook.py`**

```python
#!/usr/bin/env python3

class Checkbook:
    def __init__(self):
        self.balance = 0.0

    def deposit(self, amount):
        if amount <= 0:
            print("Deposit amount must be positive.")
            return
        self.balance += amount
        print(f"Deposited ${amount:.2f}")
        print(f"Current Balance: ${self.balance:.2f}\n")

    def withdraw(self, amount):
        if amount <= 0:
            print("Withdrawal amount must be positive.")
            return
        if amount > self.balance:
            print("Insufficient funds to complete the withdrawal.")
            print(f"Current Balance: ${self.balance:.2f}\n")
            return
        self.balance -= amount
        print(f"Withdrew ${amount:.2f}")
        print(f"Current Balance: ${self.balance:.2f}\n")

    def get_balance(self):
        print(f"Current Balance: ${self.balance:.2f}\n")


def get_positive_float(prompt):
    """
    Helper function to safely read a positive number from user.
    Returns the float value or None if input is invalid/cancelled.
    """
    while True:
        try:
            value = input(prompt).strip()
            if not value:
                print("No input received. Try again.\n")
                continue

            amount = float(value)
            if amount <= 0:
                print("Please enter a positive number.\n")
                continue

            return amount

        except ValueError:
            print("Invalid amount. Please enter a valid number (e.g. 50.25).\n")
        except KeyboardInterrupt:
            print("\nOperation cancelled.")
            return None


def main():
    cb = Checkbook()
    print("Welcome to your checkbook!\n")

    while True:
        action = input(
            "What would you like to do? "
            "(deposit / withdraw / balance / exit): "
        ).strip().lower()

        if action in ('exit', 'quit', 'q'):
            print("Goodbye!\n")
            break

        elif action == 'deposit':
            amount = get_positive_float("Enter the amount to deposit: $")
            if amount is not None:
                cb.deposit(amount)

        elif action == 'withdraw':
            amount = get_positive_float("Enter the amount to withdraw: $")
            if amount is not None:
                cb.withdraw(amount)

        elif action == 'balance':
            cb.get_balance()

        elif action == '':
            print("No command entered. Try again.\n")

        else:
            print("Invalid command. Please choose from: deposit, withdraw, balance, exit\n")


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\nProgram terminated by user.")
    except Exception as e:
        print(f"\nAn unexpected error occurred: {e}")
        print("The checkbook program has stopped.")
```
### 6. Debugging - Tic Tac Toe Python

**Objective:** Use ChatGPT to identify and correct errors in code samples. (There may be several errors on the code)

**Game Overview**: Players alternate placing "X" or "O" on a 3x3 board, aiming to get three in a row horizontally, vertically, or diagonally to win.

```
$ cat tic.py
#!/usr/bin/python3
def print_board(board):
    for row in board:
        print(" | ".join(row))
        print("-" * 5)

def check_winner(board):
    for row in board:
        if row.count(row[0]) == len(row) and row[0] != " ":
            return True

    for col in range(len(board[0])):
        if board[0][col] == board[1][col] == board[2][col] and board[0][col] != " ":
            return True

    if board[0][0] == board[1][1] == board[2][2] and board[0][0] != " ":
        return True

    if board[0][2] == board[1][1] == board[2][0] and board[0][2] != " ":
        return True

    return False

def tic_tac_toe():
    board = [[" "]*3 for _ in range(3)]
    player = "X"
    while not check_winner(board):
        print_board(board)
        row = int(input("Enter row (0, 1, or 2) for player " + player + ": "))
        col = int(input("Enter column (0, 1, or 2) for player " + player + ": "))
        if board[row][col] == " ":
            board[row][col] = player
            if player == "X":
                player = "O"
            else:
                player = "X"
        else:
            print("That spot is already taken! Try again.")

    print_board(board)
    print("Player " + player + " wins!")

tic_tac_toe()
```

You can download the code [here](https://github.com/hs-hq-service/3156/blob/main/tic.py).

**Warning:** Test all the user inputs !

**Repo:**

-   GitHub repository: `holbertonschool-chatgpt-introduction`
-   Directory: `debugging`
-   File: `tic.py`

**💡 Solution — `tic.py`**

```python
#!/usr/bin/python3
"""
Tic Tac Toe Game
Players alternate placing X/O on a 3x3 board.
First to get 3 in a row (horizontal, vertical, diagonal) wins.
"""

def print_board(board):
    """Print the current state of the Tic Tac Toe board."""
    print("\nCurrent Board:")
    print("  0 | 1 | 2 ")
    print(" -----------")
    for i, row in enumerate(board):
        print(f"{i} {' | '.join(row)} ")
        if i < 2:
            print(" -----------")
    print()

def check_winner(board):
    """
    Check if there's a winner.
    Returns 'X' if X wins, 'O' if O wins, None otherwise.
    """
    # Check rows
    for row in board:
        if row[0] == row[1] == row[2] != " ":
            return row[0]
    
    # Check columns
    for col in range(3):
        if board[0][col] == board[1][col] == board[2][col] != " ":
            return board[0][col]
    
    # Check diagonals
    if board[0][0] == board[1][1] == board[2][2] != " ":
        return board[0][0]
    if board[0][2] == board[1][1] == board[2][0] != " ":
        return board[0][2]
    
    return None

def is_board_full(board):
    """Check if the board is completely filled (draw condition)."""
    return all(cell != " " for row in board for cell in row)

def get_valid_input(prompt):
    """Get valid integer input between 0-2, handles all errors gracefully."""
    while True:
        try:
            value = input(prompt).strip()
            num = int(value)
            if 0 <= num <= 2:
                return num
            else:
                print("Please enter 0, 1, or 2 only!")
        except ValueError:
            print("Invalid input! Please enter a number (0, 1, or 2).")
        except KeyboardInterrupt:
            print("\nGame cancelled by user.")
            exit(0)

def tic_tac_toe():
    """Main game loop for Tic Tac Toe."""
    board = [[" " for _ in range(3)] for _ in range(3)]
    current_player = "X"
    
    print("Welcome to Tic Tac Toe!")
    print("Enter row and column numbers (0, 1, or 2) to place your mark.\n")
    
    while True:
        print_board(board)
        
        # Check for winner or draw BEFORE next move
        winner = check_winner(board)
        if winner:
            print_board(board)
            print(f"Player {winner} WINS! 🎉")
            break
        
        if is_board_full(board):
            print_board(board)
            print("It's a DRAW! 🤝")
            break
        
        # Get valid move
        row = get_valid_input(f"Player {current_player} - Enter row (0, 1, 2): ")
        col = get_valid_input(f"Player {current_player} - Enter column (0, 1, 2): ")
        
        # Check if spot is taken
        if board[row][col] != " ":
            print("❌ That spot is already taken! Try again.")
            continue
        
        # Place mark
        board[row][col] = current_player
        
        # Switch player
        current_player = "O" if current_player == "X" else "X"

if __name__ == "__main__":
    try:
        tic_tac_toe()
    except KeyboardInterrupt:
        print("\n\nGame cancelled.")
    except Exception as e:
        print(f"\nUnexpected error: {e}")
```

<!-- solution -->
