# Python - Hello, World

> Holberton · projet #2170 · **Foundations v2.1 - Part 2**  
> https://intranet.hbtn.io/projects/2170

## Author’s disclaimer

```
Welcome to the Python world!

You'll soon find that with Python (and the majority of higher level languages), there are ten different ways to do the same thing. Some tasks will expect only one implementation, while other tasks will have multiple possible implementations.
Python has a linter / style guide, called PEP8, also now known as PyCode. At Holberton, we won't start off with using PyCode, because it's much more strict compared to PEP8. Don't worry if you see a warning when you are running PEP8, you can ignore it.

Enjoy!

- Guillaume
```

## Resources

**Read or watch**:

Use this playlist as long as you are learning Python:

- [Learn to Program](https://www.youtube.com/playlist?list=PLGLfVvz_LVvTn3cK5e6LjhgGiSeVlIRwt&cbrd=1&ucbcb=1) 

- [Whetting Your Appetite](https://docs.python.org/3/tutorial/appetite.html) 
- [Using the Python Interpreter](https://docs.python.org/3/tutorial/interpreter.html) 
- [An Informal Introduction to Python](https://docs.python.org/3/tutorial/introduction.html) (*Read up until "3.1.2. Strings" included*)
- [How To Use String Formatters in Python 3](https://realpython.com/python-f-strings/) 
- [Pycodestyle -- Style Guide for Python Code](https://pypi.org/project/pycodestyle/) 


## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- How to use the Python interpreter
- How to print text and variables using `print`
- How to use strings
- What are indexing and slicing in Python
- What is the official Python coding style and how to check your code with `pycodestyle`

## Requirements

### Python Scripts

- Allowed editors: `vi`, `vim`, `emacs`
- All your files will be interpreted/compiled on Ubuntu 20.04 LTS using python3 (version 3.8.*)
- All your files should end with a new line
- The first line of all your files should be exactly `#!/usr/bin/python3`
- A `README.md` file at the root of the repo, containing a description of the repository
- A `README.md` file, at the root of the folder of *this* project, is mandatory
- Your code should use the pycodestyle (version 2.7.*)
- All your files must be executable
- The length of your files will be tested using `wc`

## More Info

###  Pycodestyle

`Pycodestyle` is now the [new standard of Python style code](https://github.com/PyCQA/pycodestyle/issues/466)


---

## Tasks

### 0. Hello, print

Write a Python script that prints exactly `"Programming is like building a multilingual puzzle`, followed by a new line.

- Use the function `print`

```
guillaume@ubuntu:~/py/$ ./2-print.py 
"Programming is like building a multilingual puzzle
guillaume@ubuntu:~/py/$
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-hello_world`
-   File: `2-print.py`

**💡 Solution — `2-print.py`**

```python
#!/usr/bin/python3
print("\"Programming is like building a multilingual puzzle")
```
### 1. Print integer

Complete this [source code](https://github.com/hs-hq/0x00.py/blob/master/3-print_number.py) in order to print the integer stored in the variable `number`, followed by ` Battery street`, followed by a new line.

- You can find the source code [here](https://github.com/hs-hq/0x00.py/blob/master/3-print_number.py)
- The output of the script should be:
  - the number, followed by ` Battery street`,
  - followed by a new line
- You are not allowed to cast the variable `number` into a string
- Your code must be 3 lines long
- You have to use f-strings [tips](https://realpython.com/python-f-strings/)

```
guillaume@ubuntu:~/py/0x00$ ./3-print_number.py
98 Battery street
guillaume@ubuntu:~/py/0x00$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-hello_world`
-   File: `3-print_number.py`

**💡 Solution — `3-print_number.py`**

```python
#!/usr/bin/python3
number = 98
print(f"{number} Battery street")
```
### 2. Print float

Complete the source code in order to print the float stored in the variable `number` with a precision of 2 digits.

- You can find the source code [here](https://github.com/hs-hq/0x00.py/blob/master/4-print_float.py)
- The output of the program should be:
  - `Float: `, followed by the float with only 2 digits
  - followed by a new line
- You are not allowed to cast `number` to string
- You have to use f-strings

```
guillaume@ubuntu:~/py/0x00$ ./4-print_float.py
Float: 3.14
guillaume@ubuntu:~/py/0x00$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-hello_world`
-   File: `4-print_float.py`

**💡 Solution — `4-print_float.py`**

```python
#!/usr/bin/python3
number = 3.14159
print(f"Float: {number:.2f}")
```
### 3. Print string

Complete this [source code](https://github.com/hs-hq/0x00.py/blob/master/5-print_string.py) in order to print 3 times a string stored in the variable `str`, followed by its first 9 characters.

- You can find the source code [here](https://github.com/hs-hq/0x00.py/blob/master/5-print_string.py)
- The output of the program should be:
  - 3 times the value of `str`
  - followed by a new line
  - followed by the 9 first characters of `str`
  - followed by a new line
- You are not allowed to use any loops or conditional statement
- Your program should be maximum 5 lines long

```
guillaume@ubuntu:~/py/$ ./5-print_string.py 
Holberton SchoolHolberton SchoolHolberton School
Holberton
guillaume@ubuntu:~/py/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-hello_world`
-   File: `5-print_string.py`

**💡 Solution — `5-print_string.py`**

```python
#!/usr/bin/python3
str = "Holberton School"
print(f"{str * 3}")
print(f"{str[:9]}")
```
### 4. Play with strings

Complete this [source code](https://github.com/hs-hq/0x00.py/blob/master/6-concat.py) to print `Welcome to Holberton School!`

- You can find the source code [here](https://github.com/hs-hq/0x00.py/blob/master/6-concat.py)
- You are not allowed to use any loops or conditional statements.
- You have to use the variables `str1` and `str2` in your new line of code
- Your program should be exactly 5 lines long

```
guillaume@ubuntu:~/py/$ ./6-concat.py
Welcome to Holberton School!
guillaume@ubuntu:~/py/$ wc -l 6-concat.py
5 6-concat.py
guillaume@ubuntu:~/py/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-hello_world`
-   File: `6-concat.py`

**💡 Solution — `6-concat.py`**

```python
#!/usr/bin/python3
str1 = "Holberton"
str2 = "School"
str1 = f"Welcome to {str1} {str2}!"
print(str1)
```
### 5. Copy - Cut - Paste

Complete this [source code](https://github.com/hs-hq/0x00.py/blob/master/7-edges.py)

- You can find the source code [here](https://github.com/hs-hq/0x00.py/blob/master/7-edges.py)
- You are not allowed to use any loops or conditional statements
- Your program should be exactly 8 lines long
- `word_first_3` should contain the first 3 letters of the variable `word`
- `word_last_2` should contain the last 2 letters of the variable `word`
- `middle_word` should contain the value of the variable `word` without the first and last letters

```
guillaume@ubuntu:~/py/$ ./7-edges.py
First 3 letters: Hol
Last 2 letters: on
Middle word: olberto
guillaume@ubuntu:~/py/$ wc -l 7-edges.py
8 7-edges.py
guillaume@ubuntu:~/py/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-hello_world`
-   File: `7-edges.py`

**💡 Solution — `7-edges.py`**

```python
#!/usr/bin/python3
word = "Holberton"
word_first_3 = word[:3]
word_last_2 = word[-2:]
middle_word = word[1:-1]
print(f"First 3 letters: {word_first_3}")
print(f"Last 2 letters: {word_last_2}")
print(f"Middle word: {middle_word}")
```
### 6. Create a new sentence

Complete this [source code](https://github.com/hs-hq/0x00.py/blob/master/8-concat_edges.py) to print `object-oriented programming with Python`, followed by a new line.

- You can find the source code [here](https://github.com/hs-hq/0x00.py/blob/master/8-concat_edges.py)
- You are not allowed to use any loops or conditional statements
- Your program should be exactly 5 lines long
- You are not allowed to create new variables
- You are not allowed to use string literals

```
guillaume@ubuntu:~/py/$ ./8-concat_edges.py
object-oriented programming with Python
guillaume@ubuntu:~/py/$ wc -l 8-concat_edges.py
5 8-concat_edges.py
guillaume@ubuntu:~/py/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-hello_world`
-   File: `8-concat_edges.py`

**💡 Solution — `8-concat_edges.py`**

```python
#!/usr/bin/python3
str = "Python is an interpreted, interactive, object-oriented programming\
 language that combines remarkable power with very clear syntax"
str = str[39:67] + str[107:112] + str[0:6]
print(str)
```
### 7. Easter Egg

Write a Python script that prints "The Zen of Python", by TimPeters, followed by a new line.

- Your script should be maximum 98 characters long (please check with `wc -m 9-easter_egg.py`)

```
guillaume@ubuntu:~/py/$ ./9-easter_egg.py
The Zen of Python, by Tim Peters

Beautiful is better than ugly.
Explicit is better than implicit.
Simple is better than complex.
Complex is better than complicated.
Flat is better than nested.
Sparse is better than dense.
Readability counts.
Special cases aren't special enough to break the rules.
Although practicality beats purity.
Errors should never pass silently.
Unless explicitly silenced.
In the face of ambiguity, refuse the temptation to guess.
There should be one-- and preferably only one --obvious way to do it.
Although that way may not be obvious at first unless you're Dutch.
Now is better than never.
Although never is often better than *right* now.
If the implementation is hard to explain, it's a bad idea.
If the implementation is easy to explain, it may be a good idea.
Namespaces are one honking great idea -- let's do more of those!
guillaume@ubuntu:~/py/$
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-hello_world`
-   File: `9-easter_egg.py`

**💡 Solution — `9-easter_egg.py`**

```python
#!/usr/bin/python3
import this
```

<!-- solution -->
