# Python - Test-driven development

> Holberton · projet #2123 · **Foundations v2.1 - Part 2**  
> https://intranet.hbtn.io/projects/2123

![Gif](assets/giphy-4.gif)

## Background Context

### Important notice on intranet checks for Python projects

Starting from today:

- Based on the requirements of each task, **you should always write the documentation (module(s) + function(s)) and tests first**, before you actually code anything
- The intranet checks for Python projects won't be released before their first deadline, in order for you to focus more on TDD and think about all possible cases
- We strongly encourage you to work together on test cases, so that you don't miss any edge case. **But not in the implementation of them!**
- __Don't trust the user__, always think about all possible edge cases

## Resources

**Read or watch**:

- [doctest — Test interactive Python examples](https://docs.python.org/3.4/library/doctest.html) (*until "26.2.3.7. Warnings" included*)
- [doctest – Testing through documentation](https://pymotw.com/3/doctest/) 
- [Unit Tests in Python](https://www.youtube.com/watch?v=1Lfv5tUGsn8)


## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- Why Python programming is awesome
- What's an interactive test
- Why tests are important
- How to write Docstrings to create tests
- How to write documentation for each module and function
- What are the basic option flags to create tests
- How to find edge cases

## Requirements

### Python Scripts

- Allowed editors: `vi`, `vim`, `emacs`
- All your files will be interpreted/compiled on Ubuntu 20.04 LTS using python3 (version 3.8.5)
- All your files should end with a new line
- The first line of all your files should be exactly `#!/usr/bin/python3`
- A `README.md` file, at the root of the folder of the project, is mandatory
- Your code should use the pycodestyle (version 2.7.*)
- All your files must be executable
- The length of your files will be tested using `wc`

### Python Test Cases

- Allowed editors: `vi`, `vim`, `emacs`
- All your files should end with a new line
- All your test files should be inside a folder `tests`
- All your test files should be text files (extension: `.txt`)
- All your tests should be executed by using this command: `python3 -m doctest ./tests/*`
- All your modules should have a documentation (`python3 -c 'print(__import__("my_module").__doc__)' `)
- All your functions should have a documentation (`python3 -c 'print(__import__("my_module").my_function.__doc__)' `)
- A documentation is not a simple word, it's a real sentence explaining what's the purpose of the module, class or method (the length of it will be verified)
- We strongly encourage you to work together on test cases, so that you don't miss any edge case -- The Checker is checking for tests!


---

## Tasks

### 0. Integers addition

Write a function that adds 2 integers.

- Prototype: `def add_integer(a, b=98):`
- `a` and `b` must be integers or floats, otherwise raise a `TypeError` exception with the message `a must be an integer` or `b must be an integer`
- `a` and `b` must be first casted to integers if they are float
- Returns an integer: the addition of `a` and `b`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 0-main.py
#!/usr/bin/python3
add_integer = __import__('0-add_integer').add_integer

print(add_integer(1, 2))
print(add_integer(100, -2))
print(add_integer(2))
print(add_integer(100.3, -2))
try:
    print(add_integer(4, "School"))
except Exception as e:
    print(e)
try:
    print(add_integer(None))
except Exception as e:
    print(e)

guillaume@ubuntu:~/$ ./0-main.py
3
98
100
98
b must be an integer
a must be an integer
guillaume@ubuntu:~/$ python3 -m doctest -v ./tests/0-add_integer.txt | tail -2
9 passed and 0 failed.
Test passed.
guillaume@ubuntu:~/$ python3 -c 'print(__import__("0-add_integer").__doc__)' | wc -l
5
guillaume@ubuntu:~/$ python3 -c 'print(__import__("0-add_integer").add_integer.__doc__)' | wc -l
3
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-test_driven_development`
-   File: `0-add_integer.py, tests/0-add_integer.txt`

**💡 Solution — `0-add_integer.py`**

```python
#!/usr/bin/python3
"""Module for integer addition.

This module provides a function to add two integers.
"""


def add_integer(a, b=98):
    """Add two integers.

    Args:
        a: First number (int or float).
        b: Second number (int or float). Defaults to 98.

    Returns:
        The addition of a and b as an integer.

    Raises:
        TypeError: If a or b is not an integer or float.
    """
    if not isinstance(a, (int, float)):
        raise TypeError("a must be an integer")
    if not isinstance(b, (int, float)):
        raise TypeError("b must be an integer")

    return int(a) + int(b)
```

**💡 Solution — `tests/0-add_integer.txt`**

```
The ``0-add_integer`` module
============================

Using ``add_integer``
---------------------

Import the function:

    >>> add_integer = __import__('0-add_integer').add_integer

Test basic addition:

    >>> add_integer(1, 2)
    3

    >>> add_integer(100, -2)
    98

Test with default value (b=98):

    >>> add_integer(2)
    100

Test with floats (should cast to int):

    >>> add_integer(100.3, -2)
    98

    >>> add_integer(-1.9, 2.5)
    1

    >>> add_integer(2.9)
    100

Test with negative numbers:

    >>> add_integer(-5, -5)
    -10

    >>> add_integer(0, 0)
    0

Test with large numbers:

    >>> add_integer(999999, 1)
    1000000

Test error cases - first argument not int or float:

    >>> add_integer("hello", 3)
    Traceback (most recent call last):
    ...
    TypeError: a must be an integer

    >>> add_integer(None, 5)
    Traceback (most recent call last):
    ...
    TypeError: a must be an integer

    >>> add_integer([1, 2], 3)
    Traceback (most recent call last):
    ...
    TypeError: a must be an integer

Test error cases - second argument not int or float:

    >>> add_integer(5, "hello")
    Traceback (most recent call last):
    ...
    TypeError: b must be an integer

    >>> add_integer(3, None)
    Traceback (most recent call last):
    ...
    TypeError: b must be an integer

    >>> add_integer(10, [1, 2])
    Traceback (most recent call last):
    ...
    TypeError: b must be an integer

Test with no arguments:

    >>> add_integer()
    Traceback (most recent call last):
    ...
    TypeError: add_integer() missing 1 required positional argument: 'a'

Test with infinity:

    >>> add_integer(float('inf'))
    Traceback (most recent call last):
    ...
    OverflowError: cannot convert float infinity to integer

    >>> add_integer(1, float('inf'))
    Traceback (most recent call last):
    ...
    OverflowError: cannot convert float infinity to integer

Test with NaN:

    >>> add_integer(float('nan'))
    Traceback (most recent call last):
    ...
    ValueError: cannot convert float NaN to integer

    >>> add_integer(1, float('nan'))
    Traceback (most recent call last):
    ...
    ValueError: cannot convert float NaN to integer
```
### 1. Divide a matrix

Write a function that divides all elements of a matrix.

- Prototype: `def matrix_divided(matrix, div):`
- `matrix` must be a list of lists of integers or floats, otherwise raise a `TypeError` exception with the message `matrix must be a matrix (list of lists) of integers/floats`
- Each row of the `matrix` must be of the same size, otherwise raise a `TypeError` exception with the message `Each row of the matrix must have the same size`
- `div` must be a number (integer or float), otherwise raise a `TypeError` exception with the message `div must be a number`
- `div` can't be equal to `0`, otherwise raise a `ZeroDivisionError` exception with the message `division by zero`
- All elements of the matrix should be divided by `div`, rounded to 2 decimal places 
- Returns a new matrix
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 2-main.py
#!/usr/bin/python3
matrix_divided = __import__('2-matrix_divided').matrix_divided

matrix = [
    [1, 2, 3],
    [4, 5, 6]
]
print(matrix_divided(matrix, 3))
print(matrix)

guillaume@ubuntu:~/$ ./2-main.py
[[0.33, 0.67, 1.0], [1.33, 1.67, 2.0]]
[[1, 2, 3], [4, 5, 6]]
guillaume@ubuntu:~/$ python3 -m doctest -v ./tests/2-matrix_divided.txt | tail -2
5 passed and 0 failed.
Test passed.
guillaume@ubuntu:~/$ 
```

Note: you might have a different number of tests than in the above example. As usual, your tests should cover all possible cases.

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-test_driven_development`
-   File: `2-matrix_divided.py, tests/2-matrix_divided.txt`

**💡 Solution — `2-matrix_divided.py`**

```python
#!/usr/bin/python3
"""
Module for matrix division operations.

This module contains a function that divides all elements of a matrix.
"""


def matrix_divided(matrix, div):
    """
    Divides all elements of a matrix by a given divisor.

    Args:
        matrix: A list of lists of integers or floats.
        div: The divisor (must be a number).

    Returns:
        A new matrix with all elements divided by div, rounded to 2 decimals.

    Raises:
        TypeError: If matrix is not a list of lists of integers/floats.
        TypeError: If rows of matrix are not all the same size.
        TypeError: If div is not a number.
        ZeroDivisionError: If div is zero.
    """
    error_msg = "matrix must be a matrix (list of lists) of integers/floats"

    if not isinstance(matrix, list) or len(matrix) == 0:
        raise TypeError(error_msg)

    row_length = None
    for row in matrix:
        if not isinstance(row, list) or len(row) == 0:
            raise TypeError(error_msg)

        if row_length is None:
            row_length = len(row)
        elif len(row) != row_length:
            raise TypeError("Each row of the matrix must have the same size")

        for element in row:
            if not isinstance(element, (int, float)):
                raise TypeError(error_msg)

    if not isinstance(div, (int, float)):
        raise TypeError("div must be a number")

    if div == 0:
        raise ZeroDivisionError("division by zero")

    return [[round(element / div, 2) for element in row] for row in matrix]
```

**💡 Solution — `tests/2-matrix_divided.txt`**

```
===========================
Test for 2-matrix_divided.py
===========================

This module defines a matrix division function ``matrix_divided(matrix, div)``.

Usage
=====

Importing the function from the module:
    >>> matrix_divided = __import__('2-matrix_divided').matrix_divided

Testing with a basic matrix:
    >>> matrix = [[1, 2, 3], [4, 5, 6]]
    >>> print(matrix_divided(matrix, 3))
    [[0.33, 0.67, 1.0], [1.33, 1.67, 2.0]]

Testing with negative divisor:
    >>> matrix = [[1, 2, 3], [4, 5, 6]]
    >>> print(matrix_divided(matrix, -3))
    [[-0.33, -0.67, -1.0], [-1.33, -1.67, -2.0]]

Testing with float divisor:
    >>> matrix = [[1, 2, 3], [4, 5, 6]]
    >>> print(matrix_divided(matrix, 2.5))
    [[0.4, 0.8, 1.2], [1.6, 2.0, 2.4]]

Testing with floats in matrix:
    >>> matrix = [[1.5, 2.5, 3.5], [4.5, 5.5, 6.5]]
    >>> print(matrix_divided(matrix, 2))
    [[0.75, 1.25, 1.75], [2.25, 2.75, 3.25]]

Testing with mixed integers and floats:
    >>> matrix = [[1, 2.5, 3], [4.5, 5, 6]]
    >>> print(matrix_divided(matrix, 2))
    [[0.5, 1.25, 1.5], [2.25, 2.5, 3.0]]

Testing with single element matrix:
    >>> matrix = [[10]]
    >>> print(matrix_divided(matrix, 5))
    [[2.0]]

Testing with single row matrix:
    >>> matrix = [[1, 2, 3, 4]]
    >>> print(matrix_divided(matrix, 2))
    [[0.5, 1.0, 1.5, 2.0]]

Testing with single column matrix:
    >>> matrix = [[1], [2], [3]]
    >>> print(matrix_divided(matrix, 2))
    [[0.5], [1.0], [1.5]]

Testing with large numbers:
    >>> matrix = [[1000, 2000], [3000, 4000]]
    >>> print(matrix_divided(matrix, 100))
    [[10.0, 20.0], [30.0, 40.0]]

Testing with zeros in matrix:
    >>> matrix = [[0, 0], [0, 0]]
    >>> print(matrix_divided(matrix, 5))
    [[0.0, 0.0], [0.0, 0.0]]

Testing that original matrix is not modified:
    >>> matrix = [[1, 2, 3], [4, 5, 6]]
    >>> new_matrix = matrix_divided(matrix, 2)
    >>> print(matrix)
    [[1, 2, 3], [4, 5, 6]]

Error Cases
===========

Testing with division by zero:
    >>> matrix = [[1, 2, 3], [4, 5, 6]]
    >>> print(matrix_divided(matrix, 0))
    Traceback (most recent call last):
        ...
    ZeroDivisionError: division by zero

Testing with non-number divisor (string):
    >>> matrix = [[1, 2, 3], [4, 5, 6]]
    >>> print(matrix_divided(matrix, "3"))
    Traceback (most recent call last):
        ...
    TypeError: div must be a number

Testing with non-number divisor (None):
    >>> matrix = [[1, 2, 3], [4, 5, 6]]
    >>> print(matrix_divided(matrix, None))
    Traceback (most recent call last):
        ...
    TypeError: div must be a number

Testing with non-list matrix (string):
    >>> matrix = "not a matrix"
    >>> print(matrix_divided(matrix, 3))
    Traceback (most recent call last):
        ...
    TypeError: matrix must be a matrix (list of lists) of integers/floats

Testing with non-list matrix (integer):
    >>> matrix = 123
    >>> print(matrix_divided(matrix, 3))
    Traceback (most recent call last):
        ...
    TypeError: matrix must be a matrix (list of lists) of integers/floats

Testing with empty matrix:
    >>> matrix = []
    >>> print(matrix_divided(matrix, 3))
    Traceback (most recent call last):
        ...
    TypeError: matrix must be a matrix (list of lists) of integers/floats

Testing with matrix containing empty row:
    >>> matrix = [[1, 2, 3], []]
    >>> print(matrix_divided(matrix, 3))
    Traceback (most recent call last):
        ...
    TypeError: matrix must be a matrix (list of lists) of integers/floats

Testing with matrix containing non-list row:
    >>> matrix = [[1, 2, 3], "not a list"]
    >>> print(matrix_divided(matrix, 3))
    Traceback (most recent call last):
        ...
    TypeError: matrix must be a matrix (list of lists) of integers/floats

Testing with matrix containing string element:
    >>> matrix = [[1, 2, "3"], [4, 5, 6]]
    >>> print(matrix_divided(matrix, 3))
    Traceback (most recent call last):
        ...
    TypeError: matrix must be a matrix (list of lists) of integers/floats

Testing with matrix containing None element:
    >>> matrix = [[1, 2, None], [4, 5, 6]]
    >>> print(matrix_divided(matrix, 3))
    Traceback (most recent call last):
        ...
    TypeError: matrix must be a matrix (list of lists) of integers/floats

Testing with rows of different sizes:
    >>> matrix = [[1, 2, 3], [4, 5]]
    >>> print(matrix_divided(matrix, 3))
    Traceback (most recent call last):
        ...
    TypeError: Each row of the matrix must have the same size

Testing with rows of different sizes (first row shorter):
    >>> matrix = [[1, 2], [4, 5, 6]]
    >>> print(matrix_divided(matrix, 3))
    Traceback (most recent call last):
        ...
    TypeError: Each row of the matrix must have the same size

Testing with missing one argument:
    >>> matrix = [[1, 2, 3], [4, 5, 6]]
    >>> print(matrix_divided(matrix))
    Traceback (most recent call last):
        ...
    TypeError: matrix_divided() missing 1 required positional argument: 'div'

Testing with missing both arguments:
    >>> print(matrix_divided())
    Traceback (most recent call last):
        ...
    TypeError: matrix_divided() missing 2 required positional arguments: 'matrix' and 'div'

Testing with infinity as divisor:
    >>> matrix = [[1, 2, 3], [4, 5, 6]]
    >>> print(matrix_divided(matrix, float('inf')))
    [[0.0, 0.0, 0.0], [0.0, 0.0, 0.0]]

Testing with negative infinity as divisor:
    >>> matrix = [[1, 2, 3], [4, 5, 6]]
    >>> print(matrix_divided(matrix, float('-inf')))
    [[-0.0, -0.0, -0.0], [-0.0, -0.0, -0.0]]

Testing with infinity in matrix:
    >>> matrix = [[float('inf'), 2], [3, 4]]
    >>> print(matrix_divided(matrix, 2))
    [[inf, 1.0], [1.5, 2.0]]
```
### 2. Say my name

Write a function that prints `My name is <first name> <last name>`

- Prototype: `def say_my_name(first_name, last_name=""):`
- `first_name` and `last_name` must be strings otherwise, raise a `TypeError` exception with the message `first_name must be a string` or `last_name must be a string`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 3-main.py
#!/usr/bin/python3
say_my_name = __import__('3-say_my_name').say_my_name

say_my_name("John", "Smith")
say_my_name("Walter", "White")
say_my_name("Bob")
try:
    say_my_name(12, "White")
except Exception as e:
    print(e)

guillaume@ubuntu:~/$ ./3-main.py | cat -e
My name is John Smith$
My name is Walter White$
My name is Bob $
first_name must be a string$
guillaume@ubuntu:~/$ python3 -m doctest -v ./tests/3-say_my_name.txt | tail -2
5 passed and 0 failed.
Test passed.
guillaume@ubuntu:~/$ 
```

Note: you might have a different number of tests than in the above example. As usual, your tests should cover all possible cases.

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-test_driven_development`
-   File: `3-say_my_name.py, tests/3-say_my_name.txt`

**💡 Solution — `3-say_my_name.py`**

```python
#!/usr/bin/python3
"""Module for say_my_name function."""


def say_my_name(first_name, last_name=""):
    """Prints My name is <first name> <last name>.

    Args:
        first_name (str): The first name to print.
        last_name (str, optional): The last name to print. Defaults to "".

    Raises:
        TypeError: If first_name is not a string.
        TypeError: If last_name is not a string.

    Returns:
        None
    """
    if not isinstance(first_name, str):
        raise TypeError("first_name must be a string")
    if not isinstance(last_name, str):
        raise TypeError("last_name must be a string")

    print(f"My name is {first_name} {last_name}")
```

**💡 Solution — `tests/3-say_my_name.txt`**

```
===========================
Test for 3-say_my_name.py
===========================

This module defines a function ``say_my_name(first_name, last_name="")``.

Usage
=====

Importing the function:
    >>> say_my_name = __import__('3-say_my_name').say_my_name

Test with both first and last name:
    >>> say_my_name("John", "Smith")
    My name is John Smith

Test with only first name:
    >>> say_my_name("Bob")
    My name is Bob 

Test with empty first name:
    >>> say_my_name("")
    My name is  

Test with empty last name explicitly:
    >>> say_my_name("Walter", "")
    My name is Walter 

Test with long names:
    >>> say_my_name("Christopher", "Washington")
    My name is Christopher Washington

Test with special characters:
    >>> say_my_name("Jean-Pierre", "D'Angelo")
    My name is Jean-Pierre D'Angelo

Test with numbers in names (should work as they're strings):
    >>> say_my_name("Agent", "007")
    My name is Agent 007

Error Cases
===========

Test with first_name as None:
    >>> say_my_name(None, "Smith")
    Traceback (most recent call last):
        ...
    TypeError: first_name must be a string

Test with first_name as integer:
    >>> say_my_name(12, "Smith")
    Traceback (most recent call last):
        ...
    TypeError: first_name must be a string

Test with last_name as integer:
    >>> say_my_name("John", 12)
    Traceback (most recent call last):
        ...
    TypeError: last_name must be a string

Test with last_name as None:
    >>> say_my_name("John", None)
    Traceback (most recent call last):
        ...
    TypeError: last_name must be a string

Test with first_name as list:
    >>> say_my_name(["John"], "Smith")
    Traceback (most recent call last):
        ...
    TypeError: first_name must be a string

Test with last_name as list:
    >>> say_my_name("John", ["Smith"])
    Traceback (most recent call last):
        ...
    TypeError: last_name must be a string

Test with first_name as float:
    >>> say_my_name(3.14, "Smith")
    Traceback (most recent call last):
        ...
    TypeError: first_name must be a string

Test with both parameters as integers:
    >>> say_my_name(12, 34)
    Traceback (most recent call last):
        ...
    TypeError: first_name must be a string

Test with no arguments:
    >>> say_my_name()
    Traceback (most recent call last):
        ...
    TypeError: say_my_name() missing 1 required positional argument: 'first_name'

Test with first_name as boolean:
    >>> say_my_name(True, "Smith")
    Traceback (most recent call last):
        ...
    TypeError: first_name must be a string

Test with last_name as boolean:
    >>> say_my_name("John", False)
    Traceback (most recent call last):
        ...
    TypeError: last_name must be a string
```
### 3. Print square

Write a function that prints a square with the character `#`.

- Prototype: `def print_square(size):`
- `size` is the size length of the square
- `size` must be an integer, otherwise raise a `TypeError` exception with the message `size must be an integer`
- if `size` is less than `0`, raise a `ValueError` exception with the message `size must be >= 0`
- if `size` is a float and is less than 0, raise a `TypeError` exception with the message `size must be an integer`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 4-main.py
#!/usr/bin/python3
print_square = __import__('4-print_square').print_square

print_square(4)
print("")
print_square(10)
print("")
print_square(0)
print("")
print_square(1)
print("")
try:
    print_square(-1)
except Exception as e:
    print(e)
print("")

guillaume@ubuntu:~/$ ./4-main.py
####
####
####
####

##########
##########
##########
##########
##########
##########
##########
##########
##########
##########


#

size must be >= 0

guillaume@ubuntu:~/$ python3 -m doctest -v ./tests/4-print_square.txt
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-test_driven_development`
-   File: `4-print_square.py, tests/4-print_square.txt`

**💡 Solution — `4-print_square.py`**

```python
#!/usr/bin/python3
"""Module for print_square function."""


def print_square(size):
    """Print a square with the character #.

    Args:
        size: The size length of the square.

    Raises:
        TypeError: If size is not an integer.
        ValueError: If size is less than 0.
    """
    if not isinstance(size, int):
        raise TypeError("size must be an integer")
    if size < 0:
        raise ValueError("size must be >= 0")

    for _ in range(size):
        print("#" * size)
```

**💡 Solution — `tests/4-print_square.txt`**

```
The ``4-print_square`` module
======================

Using ``print_square``
-------------------

Importing the function from the module:
    >>> print_square = __import__('4-print_square').print_square

Printing a square of size 4:
    >>> print_square(4)
    ####
    ####
    ####
    ####

Printing a square of size 10:
    >>> print_square(10)
    ##########
    ##########
    ##########
    ##########
    ##########
    ##########
    ##########
    ##########
    ##########
    ##########

Printing a square of size 0:
    >>> print_square(0)

Printing a square of size 1:
    >>> print_square(1)
    #

Printing a square of size 3:
    >>> print_square(3)
    ###
    ###
    ###

Testing with non-integer types:

Passing a string:
    >>> print_square("not a number")
    Traceback (most recent call last):
        ...
    TypeError: size must be an integer

Passing a float:
    >>> print_square(2.5)
    Traceback (most recent call last):
        ...
    TypeError: size must be an integer

Passing None:
    >>> print_square(None)
    Traceback (most recent call last):
        ...
    TypeError: size must be an integer

Passing a list:
    >>> print_square([1])
    Traceback (most recent call last):
        ...
    TypeError: size must be an integer

Passing a tuple:
    >>> print_square((1,))
    Traceback (most recent call last):
        ...
    TypeError: size must be an integer

Passing a boolean True (note: booleans are integers in Python):
    >>> print_square(True)
    #

Passing a boolean False (note: booleans are integers in Python):
    >>> print_square(False)

Testing with negative values:

Passing a negative integer:
    >>> print_square(-1)
    Traceback (most recent call last):
        ...
    ValueError: size must be >= 0

Passing a negative float:
    >>> print_square(-2.5)
    Traceback (most recent call last):
        ...
    TypeError: size must be an integer

Testing with no arguments:
    >>> print_square()
    Traceback (most recent call last):
        ...
    TypeError: print_square() missing 1 required positional argument: 'size'

Testing with too many arguments:
    >>> print_square(1, 2)
    Traceback (most recent call last):
        ...
    TypeError: print_square() takes 1 positional argument but 2 were given
```
### 4. Text indentation

Write a function that prints a text with 2 new lines after each of these characters: `.`, `?` and `:`

- Prototype: `def text_indentation(text):`
- `text` must be a string, otherwise raise a `TypeError` exception with the message `text must be a string`
- There should be no space at the beginning or at the end of each printed line
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 5-main.py
#!/usr/bin/python3
text_indentation = __import__('5-text_indentation').text_indentation

text_indentation("""Lorem ipsum dolor sit amet, consectetur adipiscing elit. \
Quonam modo? Utrum igitur tibi litteram videor an totas paginas commovere? \
Non autem hoc: igitur ne illud quidem. Fortasse id optimum, sed ubi illud: \
Plus semper voluptatis? Teneo, inquit, finem illi videri nihil dolere. \
Transfer idem ad modestiam vel temperantiam, quae est moderatio cupiditatum \
rationi oboediens. Si id dicis, vicimus. Inde sermone vario sex illa a Dipylo \
stadia confecimus. Sin aliud quid voles, postea. Quae animi affectio suum \
cuique tribuens atque hanc, quam dico. Utinam quidem dicerent alium alio \
beatiorem! Iam ruinas videres""")

guillaume@ubuntu:~/$ ./5-main.py | cat -e
Lorem ipsum dolor sit amet, consectetur adipiscing elit.$
$
Quonam modo?$
$
Utrum igitur tibi litteram videor an totas paginas commovere?$
$
Non autem hoc:$
$
igitur ne illud quidem.$
$
Fortasse id optimum, sed ubi illud:$
$
Plus semper voluptatis?$
$
Teneo, inquit, finem illi videri nihil dolere.$
$
Transfer idem ad modestiam vel temperantiam, quae est moderatio cupiditatum rationi oboediens.$
$
Si id dicis, vicimus.$
$
Inde sermone vario sex illa a Dipylo stadia confecimus.$
$
Sin aliud quid voles, postea.$
$
Quae animi affectio suum cuique tribuens atque hanc, quam dico.$
$
Utinam quidem dicerent alium alio beatiorem! Iam ruinas videresguillaume@ubuntu:~/$
guillaume@ubuntu:~/$ python3 -m doctest -v ./tests/5-text_indentation.txt
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-test_driven_development`
-   File: `5-text_indentation.py, tests/5-text_indentation.txt`

**💡 Solution — `5-text_indentation.py`**

```python
#!/usr/bin/python3
"""Module for text indentation.

This module provides a function text_indentation(text) that
prints a text, adding 2 new lines after each of these characters:
'.', '?' and ':'.
"""


def text_indentation(text):
    """Print a text with 2 new lines after '.', '?' and ':'.

    Args:
        text (str): The string to be printed.

    Raises:
        TypeError: If text is not a string.
    """
    if not isinstance(text, str):
        raise TypeError("text must be a string")

    i = 0
    while i < len(text):
        # Skip leading spaces at the beginning of a line
        while i < len(text) and text[i] == ' ':
            i += 1

        # Print characters until we hit punctuation or end
        while i < len(text):
            print(text[i], end="")
            if text[i] in '.?:':
                print("\n\n", end="")
                i += 1
                break
            i += 1
```

**💡 Solution — `tests/5-text_indentation.txt`**

```
============================
Test for 5-text_indentation.py
============================

This module defines a function ``text_indentation(text)``.

Importing the function:
    >>> text_indentation = __import__('5-text_indentation').text_indentation

Basic usage
===========

    >>> text_indentation("Hello world. How are you?")
    Hello world.
    <BLANKLINE>
    How are you?
    <BLANKLINE>

Multiple punctuation
====================

    >>> text_indentation("First line: second line. Third line?")
    First line:
    <BLANKLINE>
    second line.
    <BLANKLINE>
    Third line?
    <BLANKLINE>

Leading and trailing spaces
===========================

    >>> text_indentation("  Space before.  Space after? ")
    Space before.
    <BLANKLINE>
    Space after?
    <BLANKLINE>

Empty string
============

    >>> text_indentation("")

TypeError if not string
=======================

    >>> text_indentation(123)
    Traceback (most recent call last):
    ...
    TypeError: text must be a string

    >>> text_indentation(None)
    Traceback (most recent call last):
    ...
    TypeError: text must be a string

Multiple lines, multiple punctuations
=====================================

    >>> text_indentation("Lorem ipsum. Quonam modo? Non autem hoc: Plus semper voluptatis?")
    Lorem ipsum.
    <BLANKLINE>
    Quonam modo?
    <BLANKLINE>
    Non autem hoc:
    <BLANKLINE>
    Plus semper voluptatis?
    <BLANKLINE>

Mixed spacing and punctuation
=============================

    >>> text_indentation(" A. B? C: D")
    A.
    <BLANKLINE>
    B?
    <BLANKLINE>
    C:
    <BLANKLINE>
    D

Single word, no punctuation
===========================

    >>> text_indentation("Holberton School")
    Holberton School

Trailing punctuation only
=========================

    >>> text_indentation("End here:")
    End here:
    <BLANKLINE>

No arguments
============

    >>> text_indentation()
    Traceback (most recent call last):
    ...
    TypeError: text_indentation() missing 1 required positional argument: 'text'
```
### 5. Max integer - Unittest

Since the beginning you have been creating "Interactive tests". For this exercise, you will add Unittests.

In this task, you will write unittests for the function `def max_integer(list=[]):`.

- Your test file should be inside a folder `tests`
- You have to use the [unittest module](https://docs.python.org/3.4/library/unittest.html#module-unittest) 
- Your test file should be python files (extension: `.py`)
- Your test file should be executed by using this command: `python3 -m unittest tests.6-max_integer_test` 
- All tests you make must be passable by the function below
- We strongly encourage you to work together on test cases, so that you don't miss any edge case

```
guillaume@ubuntu:~/$ cat 6-max_integer.py
#!/usr/bin/python3
"""Module to find the max integer in a list
"""


def max_integer(list=[]):
    """Function to find and return the max integer in a list of integers
        If the list is empty, the function returns None
    """
    if len(list) == 0:
        return None
    result = list[0]
    i = 1
    while i < len(list):
        if list[i] > result:
            result = list[i]
        i += 1
    return result

guillaume@ubuntu:~/$ 
guillaume@ubuntu:~/$ cat 6-main.py
#!/usr/bin/python3
max_integer = __import__('6-max_integer').max_integer

print(max_integer([1, 2, 3, 4]))
print(max_integer([1, 3, 4, 2]))
guillaume@ubuntu:~/$
guillaume@ubuntu:~/$ ./6-main.py
4
4
guillaume@ubuntu:~/$
guillaume@ubuntu:~/$ python3 -m unittest tests.6-max_integer_test 2>&1 | tail -1
OK
guillaume@ubuntu:~/$
guillaume@ubuntu:~/$ head -7 tests/6-max_integer_test.py 
#!/usr/bin/python3
"""Unittest for max_integer([..])
"""
import unittest
max_integer = __import__('6-max_integer').max_integer

class TestMaxInteger(unittest.TestCase):
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-test_driven_development`
-   File: `tests/6-max_integer_test.py`

**💡 Solution — `tests/6-max_integer_test.py`**

```python
#!/usr/bin/python3
"""Unittest for max_integer([..])
"""
import unittest
max_integer = __import__('6-max_integer').max_integer


class TestMaxInteger(unittest.TestCase):
    """Test cases for max_integer function"""

    def test_regular_list(self):
        """Test with a regular list of integers"""
        self.assertEqual(max_integer([1, 2, 3, 4]), 4)

    def test_unordered_list(self):
        """Test with an unordered list"""
        self.assertEqual(max_integer([1, 3, 4, 2]), 4)

    def test_max_at_beginning(self):
        """Test when max is at the beginning"""
        self.assertEqual(max_integer([4, 3, 2, 1]), 4)

    def test_max_at_middle(self):
        """Test when max is in the middle"""
        self.assertEqual(max_integer([1, 3, 4, 2]), 4)

    def test_one_element(self):
        """Test with a list containing one element"""
        self.assertEqual(max_integer([5]), 5)

    def test_empty_list(self):
        """Test with an empty list"""
        self.assertIsNone(max_integer([]))

    def test_negative_numbers(self):
        """Test with negative numbers"""
        self.assertEqual(max_integer([-1, -2, -3, -4]), -1)

    def test_mixed_numbers(self):
        """Test with mixed positive and negative numbers"""
        self.assertEqual(max_integer([-1, 2, -3, 4]), 4)

    def test_all_same_values(self):
        """Test with all elements being the same"""
        self.assertEqual(max_integer([5, 5, 5, 5]), 5)

    def test_with_zero(self):
        """Test with zero in the list"""
        self.assertEqual(max_integer([0, 1, 2, 3]), 3)

    def test_only_zero(self):
        """Test with only zero"""
        self.assertEqual(max_integer([0]), 0)

    def test_large_numbers(self):
        """Test with large numbers"""
        self.assertEqual(max_integer([1000, 2000, 3000, 4000]), 4000)

    def test_negative_and_zero(self):
        """Test with negative numbers and zero"""
        self.assertEqual(max_integer([-5, -2, 0, -3]), 0)

    def test_two_elements(self):
        """Test with two elements"""
        self.assertEqual(max_integer([1, 2]), 2)

    def test_default_empty_list(self):
        """Test calling function without arguments"""
        self.assertIsNone(max_integer())


if __name__ == '__main__':
    unittest.main()
```

<!-- solution -->
