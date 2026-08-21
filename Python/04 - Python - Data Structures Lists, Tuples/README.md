# Python - Data Structures: Lists, Tuples

> Holberton · projet #2120 · **Foundations v2.1 - Part 2**  
> https://intranet.hbtn.io/projects/2120

## Resources

**Read or watch**:

- [3.1.3. Lists](https://docs.python.org/3/tutorial/introduction.html#lists) 
- [Data structures](https://docs.python.org/3/tutorial/datastructures.html) (*until `5.3. Tuples and Sequences` included*)
- [Learn to Program 6 : Lists](https://www.youtube.com/watch?v=A1HUzrvS-Pw) 

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- What are lists and how to use them
- What are the differences and similarities between strings and lists
- What are the most common methods of lists and how to use them
- How to use lists as stacks and queues
- What are list comprehensions and how to use them
- What are tuples and how to use them
- When to use tuples versus lists
- What is a sequence
- What is tuple packing
- What is sequence unpacking
- What is the `del` statement and how to use it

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


---

## Tasks

### 0. Print a list of integers

Write a function that prints all integers of a list.

- Prototype: `def print_list_integer(my_list=[]):`
- Format: one integer per line. See example
- You are not allowed to import any module
- You can assume that the list only contains integers
- You are not allowed to cast integers into strings
- You have to print the integers with string format

```
guillaume@ubuntu:~/$ cat 0-main.py
#!/usr/bin/python3
print_list_integer = __import__('0-print_list_integer').print_list_integer

my_list = [1, 2, 3, 4, 5]
print_list_integer(my_list)

guillaume@ubuntu:~/$ ./0-main.py
1
2
3
4
5
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-data_structures`
-   File: `0-print_list_integer.py`

**💡 Solution — `0-print_list_integer.py`**

```python
#!/usr/bin/python3
"""Module that contains the print_list_integer function."""


def print_list_integer(my_list=[]):
    """Print all integers of a list.

    Args:
        my_list: The list of integers to print.
    """
    for i in my_list:
        print("{:d}".format(i))
```
### 1. Secure access to an element in a list

Write a function that retrieves an element from a list.

- Prototype: `def element_at(my_list, idx):`
- If `idx` is negative, the function should return `None`
- If `idx` is out of range (> of number of element in `my_list`), the function should return `None` 
- You are not allowed to import any module
- You are not allowed to use `try/except`

```
guillaume@ubuntu:~/$ cat 1-main.py
#!/usr/bin/python3
element_at = __import__('1-element_at').element_at

my_list = [1, 2, 3, 4, 5]
idx = 3
print("Element at index {:d} is {}".format(idx, element_at(my_list, idx)))

guillaume@ubuntu:~/$ ./1-main.py
Element at index 3 is 4
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-data_structures`
-   File: `1-element_at.py`

**💡 Solution — `1-element_at.py`**

```python
#!/usr/bin/python3


def element_at(my_list, idx):
    """Retrieves an element from a list at a given index.

    Args:
        my_list: The list to retrieve the element from.
        idx: The index of the element to retrieve.

    Returns:
        The element at the specified index, or None if the index is
        out of range or negative.
    """
    if idx < 0 or idx >= len(my_list):
        return None
    return my_list[idx]
```
### 2. Replace element

Write a function that replaces an element of a list at a specific position.

- Prototype: `def replace_in_list(my_list, idx, element):`
- If `idx` is negative, the function should not modify anything, and returns the original list
- If `idx` is out of range (> of number of element in `my_list`), the function should not modify anything, and returns the original list
- You are not allowed to import any module
- You are not allowed to use `try/except`

```
guillaume@ubuntu:~/$ cat 2-main.py
#!/usr/bin/python3
replace_in_list = __import__('2-replace_in_list').replace_in_list

my_list = [1, 2, 3, 4, 5]
idx = 3
new_element = 9
new_list = replace_in_list(my_list, idx, new_element)

print(new_list)
print(my_list)

guillaume@ubuntu:~/$ ./2-main.py
[1, 2, 3, 9, 5]
[1, 2, 3, 9, 5]
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-data_structures`
-   File: `2-replace_in_list.py`

**💡 Solution — `2-replace_in_list.py`**

```python
#!/usr/bin/python3
def replace_in_list(my_list, idx, element):
    """Replaces an element in a list at a specific position.

    Args:
        my_list: The list to modify.
        idx: The index position to replace.
        element: The new element to insert.

    Returns:
        The modified list, or the original list if idx is out of range.
    """
    if idx < 0 or idx >= len(my_list):
        return my_list
    my_list[idx] = element
    return my_list
```
### 3. Print a list of integers... in reverse!

Write a function that prints all integers of a list, in reverse order.

- Prototype: `def print_reversed_list_integer(my_list=[]):`
- Format: one integer per line. See example
- You are not allowed to import any module
- You can assume that the list only contains integers
- You are not allowed to cast integers into strings
- You have to print the integers with string format

```
guillaume@ubuntu:~/$ cat 3-main.py
#!/usr/bin/python3
print_reversed_list_integer = __import__('3-print_reversed_list_integer').print_reversed_list_integer

my_list = [1, 2, 3, 4, 5]
print_reversed_list_integer(my_list)

guillaume@ubuntu:~/$ ./3-main.py
5
4
3
2
1
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-data_structures`
-   File: `3-print_reversed_list_integer.py`

**💡 Solution — `3-print_reversed_list_integer.py`**

```python
#!/usr/bin/python3
"""Module to print list integers in reverse order."""


def print_reversed_list_integer(my_list=[]):
    """Print all integers of a list in reverse order.

    Args:
        my_list: The list of integers to print in reverse.
    """
    if my_list:
        for i in reversed(my_list):
            print("{:d}".format(i))
```
### 4. Replace in a copy

Write a function that replaces an element in a list at a specific position without modifying the original list.

- Prototype: `def new_in_list(my_list, idx, element):`
- If `idx` is negative, the function should return a copy of the original `list`
- If `idx` is out of range (> of number of element in `my_list`), the function should return a copy of the original `list`
- You are not allowed to import any module
- You are not allowed to use `try/except`

```
guillaume@ubuntu:~/$ cat 4-main.py
#!/usr/bin/python3
new_in_list = __import__('4-new_in_list').new_in_list

my_list = [1, 2, 3, 4, 5]
idx = 3
new_element = 9
new_list = new_in_list(my_list, idx, new_element)

print(new_list)
print(my_list)

guillaume@ubuntu:~/$ ./4-main.py
[1, 2, 3, 9, 5]
[1, 2, 3, 4, 5]
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-data_structures`
-   File: `4-new_in_list.py`

**💡 Solution — `4-new_in_list.py`**

```python
#!/usr/bin/python3


def new_in_list(my_list, idx, element):
    """Replace an element in a list at a specific position without modifying
    the original list.

    Args:
        my_list: The original list.
        idx: The index position where the element should be replaced.
        element: The new element to insert at the specified index.

    Returns:
        A new list with the element replaced at the specified index.
        If idx is negative or out of range, returns a copy of the original
        list.
    """
    if idx < 0 or idx >= len(my_list):
        return my_list.copy()

    new_list = my_list.copy()
    new_list[idx] = element
    return new_list
```
### 5. Can you C me now?

Write a function that removes all characters `c` and `C` from a string.

- Prototype: `def no_c(my_string):`
- The function should return the new string
- You are not allowed to import any module
- You are not allowed to use `str.replace()`

```
guillaume@ubuntu:~/$ cat 5-main.py
#!/usr/bin/python3
no_c = __import__('5-no_c').no_c

print(no_c("Best School"))
print(no_c("Chicago"))
print(no_c("C is fun!"))

guillaume@ubuntu:~/$ ./5-main.py
Best Shool
hiago
 is fun!
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-data_structures`
-   File: `5-no_c.py`

**💡 Solution — `5-no_c.py`**

```python
#!/usr/bin/python3


def no_c(my_string):
    """Remove all characters c and C from a string.

    Args:
        my_string: The input string to process.

    Returns:
        A new string with all 'c' and 'C' characters removed.
    """
    if my_string is None:
        return None
    return "".join(char for char in my_string if char not in "cC")
```
### 6. Lists of lists = Matrix

Write a function that prints a matrix of integers.

- Prototype: `def print_matrix_integer(matrix=[[]]):`
- Format: see example
- You are not allowed to import any module
- You can assume that the list only contains integers
- You are not allowed to cast integers into strings
- You have to use `str.format()` to print integers

```
guillaume@ubuntu:~/$ cat 6-main.py
#!/usr/bin/python3
print_matrix_integer = __import__('6-print_matrix_integer').print_matrix_integer

matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

print_matrix_integer(matrix)
print("--")
print_matrix_integer()

guillaume@ubuntu:~/$ ./6-main.py | cat -e
1 2 3$
4 5 6$
7 8 9$
--$
$
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-data_structures`
-   File: `6-print_matrix_integer.py`

**💡 Solution — `6-print_matrix_integer.py`**

```python
#!/usr/bin/python3


def print_matrix_integer(matrix=[[]]):
    """Prints a matrix of integers.

    Args:
        matrix: A list of lists containing integers.

    Returns:
        None
    """
    for row in matrix:
        for j, element in enumerate(row):
            if j > 0:
                print(" ", end="")
            print("{:d}".format(element), end="")
        print()
```
### 7. Tuples addition

Write a function that adds 2 tuples.

- Prototype: `def add_tuple(tuple_a=(), tuple_b=()):`
- Returns a tuple with 2 integers:
  - The first element should be the addition of the first element of each argument
  - The second element should be the addition of the second element of each argument
- You are not allowed to import any module
- You can assume that the two tuples will only contain integers
- If a tuple is smaller than 2, use the value `0` for each missing integer
- If a tuple is bigger than 2, use only the first 2 integers

```
guillaume@ubuntu:~/$ cat 7-main.py
#!/usr/bin/python3
add_tuple = __import__('7-add_tuple').add_tuple

tuple_a = (1, 89)
tuple_b = (88, 11)
new_tuple = add_tuple(tuple_a, tuple_b)
print(new_tuple)

print(add_tuple(tuple_a, (1, )))
print(add_tuple(tuple_a, ()))

guillaume@ubuntu:~/$ ./7-main.py
(89, 100)
(2, 89)
(1, 89)
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-data_structures`
-   File: `7-add_tuple.py`

**💡 Solution — `7-add_tuple.py`**

```python
#!/usr/bin/python3


def add_tuple(tuple_a=(), tuple_b=()):
    """
    Adds two tuples element-wise.

    Args:
        tuple_a: First tuple (default: empty tuple)
        tuple_b: Second tuple (default: empty tuple)

    Returns:
        A tuple with 2 elements:
        - First element: sum of first elements of tuple_a and tuple_b
        - Second element: sum of second elements of tuple_a and tuple_b
        If a tuple has fewer than 2 elements, 0 is used for missing values
    """
    a1 = tuple_a[0] if len(tuple_a) >= 1 else 0
    a2 = tuple_a[1] if len(tuple_a) >= 2 else 0
    b1 = tuple_b[0] if len(tuple_b) >= 1 else 0
    b2 = tuple_b[1] if len(tuple_b) >= 2 else 0

    return (a1 + b1, a2 + b2)
```
### 8. More returns!

Write a function that returns a tuple with the length of a string and its first character.

- Prototype: `def multiple_returns(sentence):`
- If the sentence is empty, the first character should be equal to `None`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 8-main.py
#!/usr/bin/python3
multiple_returns = __import__('8-multiple_returns').multiple_returns

sentence = "At school, I learnt C!"
length, first = multiple_returns(sentence)
print("Length: {:d} - First character: {}".format(length, first))

guillaume@ubuntu:~/$ ./8-main.py
Length: 22 - First character: A
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-data_structures`
-   File: `8-multiple_returns.py`

**💡 Solution — `8-multiple_returns.py`**

```python
#!/usr/bin/python3


def multiple_returns(sentence):
    """Returns a tuple with the length of a string and its first character.

    Args:
        sentence: The string to process.

    Returns:
        A tuple containing the length of the sentence and its first character.
        If the sentence is empty, the first character is None.
    """
    length = len(sentence)
    first_char = sentence[0] if length > 0 else None
    return (length, first_char)
```
### 9. Find the max

Write a function that finds the biggest integer of a list. 

- Prototype: `def max_integer(my_list=[]):`
- If the list is empty, return `None`
- You can assume that the list only contains integers
- You are not allowed to import any module
- You are not allowed to use the builtin `max()`

```
guillaume@ubuntu:~/$ cat 9-main.py
#!/usr/bin/python3
max_integer = __import__('9-max_integer').max_integer

my_list = [1, 90, 2, 13, 34, 5, -13, 3]
max_value = max_integer(my_list)
print("Max: {}".format(max_value))

guillaume@ubuntu:~/$ ./9-main.py
Max: 90
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-data_structures`
-   File: `9-max_integer.py`

**💡 Solution — `9-max_integer.py`**

```python
#!/usr/bin/python3

def max_integer(my_list=[]):
    """Find the maximum integer in a list.

    Args:
        my_list: List of integers to search.

    Returns:
        The maximum integer in the list, or None if the list is empty.
    """
    if not my_list:
        return None

    max_value = my_list[0]
    for num in my_list:
        if num > max_value:
            max_value = num

    return max_value
```
### 10. Only by 2

Write a function that finds all multiples of 2 in a list.

- Prototype: `def divisible_by_2(my_list=[]):`
- Return a new list with `True` or `False`, depending on whether the integer at the same position in the original list is a multiple of 2
- The new list should have the same size as the original list
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 10-main.py
#!/usr/bin/python3
divisible_by_2 = __import__('10-divisible_by_2').divisible_by_2

my_list = [0, 1, 2, 3, 4, 5, 6]
list_result = divisible_by_2(my_list)

i = 0
while i < len(list_result):
    print("{:d} {:s} divisible by 2".format(my_list[i], "is" if list_result[i] else "is not"))
    i += 1

guillaume@ubuntu:~/$ ./10-main.py
0 is divisible by 2
1 is not divisible by 2
2 is divisible by 2
3 is not divisible by 2
4 is divisible by 2
5 is not divisible by 2
6 is divisible by 2
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-data_structures`
-   File: `10-divisible_by_2.py`

**💡 Solution — `10-divisible_by_2.py`**

```python
#!/usr/bin/python3


def divisible_by_2(my_list=[]):
    """
    Find all multiples of 2 in a list.

    Args:
        my_list: A list of integers.

    Returns:
        A new list with True or False depending on whether the integer
        at the same position in the original list is a multiple of 2.
    """
    if my_list is None:
        return None

    return [element % 2 == 0 for element in my_list]
```
### 11. Delete at

Write a function that deletes the item at a specific position in a list.

- Prototype: `def delete_at(my_list=[], idx=0):`
- If `idx` is negative or out of range, nothing change (returns the same list)
- You are not allowed to use `pop()`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 11-main.py
#!/usr/bin/python3
delete_at = __import__('11-delete_at').delete_at

my_list = [1, 2, 3, 4, 5]
idx = 3
new_list = delete_at(my_list, idx)
print(new_list)
print(my_list)

guillaume@ubuntu:~/$ ./11-main.py
[1, 2, 3, 5]
[1, 2, 3, 5]
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-data_structures`
-   File: `11-delete_at.py`

**💡 Solution — `11-delete_at.py`**

```python
#!/usr/bin/python3
"""Module that deletes an item at a specific position in a list."""


def delete_at(my_list=[], idx=0):
    """Delete an item at a specific position in a list.

    Args:
        my_list: The list to delete from
        idx: The index position to delete at

    Returns:
        The same list with the item deleted, or unchanged if idx is invalid
    """
    if idx < 0 or idx >= len(my_list):
        return my_list
    del my_list[idx]
    return my_list
```
### 12. Switch

Complete the source code in order to switch value of `a` and `b`

- You can find the source code [here](https://github.com/hs-hq/0x03.py/blob/main/12-switch_py)
- Your code should be inserted where the comment is (line 4)
- Your program should be exactly 5 lines long

```
guillaume@ubuntu:~/py/$ ./12-switch.py
a=10 - b=89
guillaume@ubuntu:~/py/$ wc -l 12-switch.py
5 12-switch.py
guillaume@ubuntu:~/py/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-data_structures`
-   File: `12-switch.py`

**💡 Solution — `12-switch.py`**

```python
#!/usr/bin/python3
a = 89
b = 10
a, b = b, a
print("a={:d} - b={:d}".format(a, b))
```

<!-- solution -->
