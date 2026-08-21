# Python - More Data Structures: Set, Dictionary

> Holberton · projet #2121 · **Foundations v2.1 - Part 2**  
> https://intranet.hbtn.io/projects/2121

## Resources

**Read or watch**:

- [Data structures](https://docs.python.org/3/tutorial/datastructures.html) 
- [Lambda, filter, reduce and map](https://python-course.eu/advanced-python/lambda-filter-reduce-map.php) 
- [Learn to Program 12 Lambda Map Filter Reduce](https://www.youtube.com/watch?v=1GAC6KQUPeg) 

**man or help**:

- `python3`

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- Why Python programming is awesome
- What are sets and how to use them
- What are the most common methods of set and how to use them
- When to use sets versus lists
- How to iterate into a set
- What are dictionaries and how to use them
- When to use dictionaries versus lists or sets
- What is a key in a dictionary
- How to iterate over a dictionary
- What is a lambda function
- What are the map, reduce and filter functions

## Requirements

### General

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

### 0. Squared simple

Write a function that computes the square value of all integers of a matrix.

- Prototype: `def square_matrix_simple(matrix=[]):`
- `matrix` is a 2 dimensional array
- Returns a new matrix:
  - Same size as `matrix`
  - Each value should be the square of the value of the input
- Initial matrix should not be modified
- You are not allowed to import any module
- You are allowed to use regular loops, `map`, etc.

```
guillaume@ubuntu:~/$ cat 0-main.py
#!/usr/bin/python3
square_matrix_simple = __import__('0-square_matrix_simple').square_matrix_simple

matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

new_matrix = square_matrix_simple(matrix)
print(new_matrix)
print(matrix)

guillaume@ubuntu:~/$ ./0-main.py
[[1, 4, 9], [16, 25, 36], [49, 64, 81]]
[[1, 2, 3], [4, 5, 6], [7, 8, 9]]
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-more_data_structures`
-   File: `0-square_matrix_simple.py`

**💡 Solution — `0-square_matrix_simple.py`**

```python
#!/usr/bin/python3
"""Module that contains the square_matrix_simple function."""


def square_matrix_simple(matrix=[]):
    """Compute the square value of all integers in a matrix.

    Args:
        matrix: A 2-dimensional array of integers.

    Returns:
        A new matrix with the same size where each value is the square
        of the value in the input matrix.
    """
    return [[element ** 2 for element in row] for row in matrix]
```
### 1. Search and replace

Write a function that replaces all occurrences of an element by another in a new list.

- Prototype: `def search_replace(my_list, search, replace):`
- `my_list` is the initial list
- `search` is the element to replace in the list
- `replace` is the new element
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 1-main.py
#!/usr/bin/python3
search_replace = __import__('1-search_replace').search_replace

my_list = [1, 2, 3, 4, 5, 4, 2, 1, 1, 4, 89]
new_list = search_replace(my_list, 2, 89)

print(new_list)
print(my_list)

guillaume@ubuntu:~/$ ./1-main.py
[1, 89, 3, 4, 5, 4, 89, 1, 1, 4, 89]
[1, 2, 3, 4, 5, 4, 2, 1, 1, 4, 89]
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-more_data_structures`
-   File: `1-search_replace.py`

**💡 Solution — `1-search_replace.py`**

```python
#!/usr/bin/python3
"""Module for search and replace function."""


def search_replace(my_list, search, replace):
    """Replace all occurrences of an element in a list with another element.

    Args:
        my_list: The original list to search in.
        search: The element to search for.
        replace: The element to replace search with.

    Returns:
        A new list with all occurrences of search replaced by replace.
    """
    if my_list is None:
        return None
    return [replace if element == search else element for element in my_list]
```
### 2. Unique addition

Write a function that adds all unique integers in a list (only once for each integer).

- Prototype: `def uniq_add(my_list=[]):`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 2-main.py
#!/usr/bin/python3
uniq_add = __import__('2-uniq_add').uniq_add

my_list = [1, 2, 3, 1, 4, 2, 5]
result = uniq_add(my_list)
print("Result: {:d}".format(result))

guillaume@ubuntu:~/$ ./2-main.py
Result: 15
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-more_data_structures`
-   File: `2-uniq_add.py`

**💡 Solution — `2-uniq_add.py`**

```python
#!/usr/bin/python3
"""Module for adding unique integers from a list."""


def uniq_add(my_list=[]):
    """
    Add all unique integers in a list.

    Args:
        my_list: A list of integers.

    Returns:
        The sum of all unique integers in the list.
    """
    return sum(set(my_list))
```
### 3. Present in both

Write a function that returns a set of common elements in two sets.

- Prototype: `def common_elements(set_1, set_2):`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 3-main.py
#!/usr/bin/python3
common_elements = __import__('3-common_elements').common_elements

set_1 = { "Python", "C", "Javascript" }
set_2 = { "Bash", "C", "Ruby", "Perl" }
c_set = common_elements(set_1, set_2)
print(sorted(list(c_set)))

guillaume@ubuntu:~/$ ./3-main.py
['C']
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-more_data_structures`
-   File: `3-common_elements.py`

**💡 Solution — `3-common_elements.py`**

```python
#!/usr/bin/python3
"""Module for finding common elements in two sets."""


def common_elements(set_1, set_2):
    """
    Returns a set of common elements in two sets.

    Args:
        set_1: The first set.
        set_2: The second set.

    Returns:
        A set containing elements that are present in both sets.
    """
    return set_1 & set_2
```
### 4. Only differents

Write a function that returns a set of all elements present in only one set.

- Prototype: `def only_diff_elements(set_1, set_2):`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 4-main.py
#!/usr/bin/python3
only_diff_elements = __import__('4-only_diff_elements').only_diff_elements

set_1 = { "Python", "C", "Javascript" }
set_2 = { "Bash", "C", "Ruby", "Perl" }
od_set = only_diff_elements(set_1, set_2)
print(sorted(list(od_set)))

guillaume@ubuntu:~/$ ./4-main.py
['Bash', 'Javascript', 'Perl', 'Python', 'Ruby']
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-more_data_structures`
-   File: `4-only_diff_elements.py`

**💡 Solution — `4-only_diff_elements.py`**

```python
#!/usr/bin/python3


def only_diff_elements(set_1, set_2):
    """Returns a set of all elements present in only one set.

    Args:
        set_1: First set.
        set_2: Second set.

    Returns:
        A set containing elements that are in set_1 or set_2 but not in both.
    """
    return set_1 ^ set_2
```
### 5. Number of keys

Write a function that returns the number of keys in a dictionary.

- Prototype: `def number_keys(a_dictionary):`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 5-main.py
#!/usr/bin/python3
number_keys = __import__('5-number_keys').number_keys

a_dictionary = { 'language': "C", 'number': 13, 'track': "Low level" }
nb_keys = number_keys(a_dictionary)
print("Number of keys: {:d}".format(nb_keys))

guillaume@ubuntu:~/$ ./5-main.py
Number of keys: 3
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-more_data_structures`
-   File: `5-number_keys.py`

**💡 Solution — `5-number_keys.py`**

```python
#!/usr/bin/python3


def number_keys(a_dictionary):
    """
    Returns the number of keys in a dictionary.

    Args:
        a_dictionary: A dictionary object.

    Returns:
        The number of keys in the dictionary.
    """
    return len(a_dictionary)
```
### 6. Print sorted dictionary

Write a function that prints a dictionary by ordered keys.

- Prototype: `def print_sorted_dictionary(a_dictionary):`
- You can assume that all keys are strings
- Keys should be sorted by alphabetic order
- Only sort keys of the first level (don't sort keys of a dictionary inside the main dictionary)
- Dictionary values can have any type
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 6-main.py
#!/usr/bin/python3
print_sorted_dictionary = __import__('6-print_sorted_dictionary').print_sorted_dictionary

a_dictionary = { 'language': "C", 'Number': 89, 'track': "Low level", 'ids': [1, 2, 3] }
print_sorted_dictionary(a_dictionary)

guillaume@ubuntu:~/$ ./6-main.py
Number: 89
ids: [1, 2, 3]
language: C
track: Low level
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-more_data_structures`
-   File: `6-print_sorted_dictionary.py`

**💡 Solution — `6-print_sorted_dictionary.py`**

```python
#!/usr/bin/python3
"""Module for printing sorted dictionary."""


def print_sorted_dictionary(a_dictionary):
    """Print a dictionary with keys in alphabetical order.

    Args:
        a_dictionary: The dictionary to print.
    """
    for key in sorted(a_dictionary.keys()):
        print("{}: {}".format(key, a_dictionary[key]))
```
### 7. Update dictionary

Write a function that replaces or adds key/value in a dictionary.

- Prototype: `def update_dictionary(a_dictionary, key, value):`
- `key` argument will be always a string
- `value` argument will be any type
- If a key exists in the dictionary, the value will be replaced
- If a key doesn't exist in the dictionary, it will be created
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 7-main.py
#!/usr/bin/python3
update_dictionary = __import__('7-update_dictionary').update_dictionary
print_sorted_dictionary = __import__('6-print_sorted_dictionary').print_sorted_dictionary

a_dictionary = { 'language': "C", 'number': 89, 'track': "Low level" }
new_dict = update_dictionary(a_dictionary, 'language', "Python")
print_sorted_dictionary(new_dict)
print("--")
print_sorted_dictionary(a_dictionary)

print("--")
print("--")

new_dict = update_dictionary(a_dictionary, 'city', "San Francisco")
print_sorted_dictionary(new_dict)
print("--")
print_sorted_dictionary(a_dictionary)

guillaume@ubuntu:~/$ ./7-main.py
language: Python
number: 89
track: Low level
--
language: Python
number: 89
track: Low level
--
--
city: San Francisco
language: Python
number: 89
track: Low level
--
city: San Francisco
language: Python
number: 89
track: Low level
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-more_data_structures`
-   File: `7-update_dictionary.py`

**💡 Solution — `7-update_dictionary.py`**

```python
#!/usr/bin/python3


def update_dictionary(a_dictionary, key, value):
    """
    Replaces or adds key/value in a dictionary.

    Args:
        a_dictionary (dict): The dictionary to update.
        key: The key to add or update.
        value: The value to set for the key.

    Returns:
        dict: The updated dictionary.
    """
    a_dictionary[key] = value
    return a_dictionary
```
### 8. Simple delete by key

Write a function that deletes a key in a dictionary.

- Prototype: `def simple_delete(a_dictionary, key=""):`
- `key` argument will be always a string
- If a key doesn't exist, the dictionary won't change
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 8-main.py
#!/usr/bin/python3
simple_delete = __import__('8-simple_delete').simple_delete
print_sorted_dictionary = \
    __import__('6-print_sorted_dictionary').print_sorted_dictionary

a_dictionary = { 'language': "C", 'Number': 89, 'track': "Low", 'ids': [1, 2, 3] }
new_dict = simple_delete(a_dictionary, 'track')
print_sorted_dictionary(a_dictionary)
print("--")
print_sorted_dictionary(new_dict)

print("--")
print("--")
new_dict = simple_delete(a_dictionary, 'c_is_fun')
print_sorted_dictionary(a_dictionary)
print("--")
print_sorted_dictionary(new_dict)

guillaume@ubuntu:~/$ ./8-main.py
Number: 89
ids: [1, 2, 3]
language: C
--
Number: 89
ids: [1, 2, 3]
language: C
--
--
Number: 89
ids: [1, 2, 3]
language: C
--
Number: 89
ids: [1, 2, 3]
language: C
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-more_data_structures`
-   File: `8-simple_delete.py`

**💡 Solution — `8-simple_delete.py`**

```python
#!/usr/bin/python3


def simple_delete(a_dictionary, key=""):
    """
    Deletes a key in a dictionary.

    Args:
        a_dictionary (dict): The dictionary to modify.
        key (str): The key to delete. Defaults to empty string.

    Returns:
        dict: The modified dictionary.
    """
    if key in a_dictionary:
        del a_dictionary[key]
    return a_dictionary
```
### 9. Multiply by 2

Write a function that returns a new dictionary with all values multiplied by 2

- Prototype: `def multiply_by_2(a_dictionary):`
- You can assume that all values are only integers
- Returns a new dictionary
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 9-main.py
#!/usr/bin/python3
multiply_by_2 = __import__('9-multiply_by_2').multiply_by_2
print_sorted_dictionary = \
    __import__('6-print_sorted_dictionary').print_sorted_dictionary

a_dictionary = {'John': 12, 'Alex': 8, 'Bob': 14, 'Mike': 14, 'Molly': 16}
new_dict = multiply_by_2(a_dictionary)
print_sorted_dictionary(a_dictionary)
print("--")
print_sorted_dictionary(new_dict)

guillaume@ubuntu:~/$ ./9-main.py
Alex: 8
Bob: 14
John: 12
Mike: 14
Molly: 16
--
Alex: 16
Bob: 28
John: 24
Mike: 28
Molly: 32
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-more_data_structures`
-   File: `9-multiply_by_2.py`

**💡 Solution — `9-multiply_by_2.py`**

```python
#!/usr/bin/python3


def multiply_by_2(a_dictionary):
    """
    Returns a new dictionary with all values multiplied by 2.

    Args:
        a_dictionary: A dictionary with numeric values.

    Returns:
        A new dictionary with all values multiplied by 2.
    """
    return {key: value * 2 for key, value in a_dictionary.items()}
```
### 10. Best score

Write a function that returns a key with the biggest integer value.

- Prototype: `def best_score(a_dictionary):`
- You can assume that all values are only integers
- If no score found, return `None`
- You can assume all students have a different score
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 10-main.py
#!/usr/bin/python3
best_score = __import__('10-best_score').best_score

a_dictionary = {'John': 12, 'Bob': 14, 'Mike': 14, 'Molly': 16, 'Adam': 10}
best_key = best_score(a_dictionary)
print("Best score: {}".format(best_key))

best_key = best_score(None)
print("Best score: {}".format(best_key))

guillaume@ubuntu:~/$ ./10-main.py
Best score: Molly
Best score: None
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-more_data_structures`
-   File: `10-best_score.py`

**💡 Solution — `10-best_score.py`**

```python
#!/usr/bin/python3


def best_score(a_dictionary):
    """Returns a key with the biggest integer value.

    Args:
        a_dictionary: A dictionary with integer values.

    Returns:
        The key with the biggest integer value, or None if empty/None.
    """
    if not a_dictionary:
        return None

    return max(a_dictionary, key=a_dictionary.get)
```
### 11. Multiply by using map

Write a function that returns a list with all values multiplied by a number without using any loops.

- Prototype: `def multiply_list_map(my_list=[], number=0):`
- Returns a new list:
  - Same length as `my_list`
  - Each value should be multiplied by `number`
- Initial list should not be modified
- You are not allowed to import any module
- You have to use `map`
- Your file should be max 3 lines

```
guillaume@ubuntu:~/$ cat 11-main.py
#!/usr/bin/python3
multiply_list_map = __import__('11-multiply_list_map').multiply_list_map

my_list = [1, 2, 3, 4, 6]
new_list = multiply_list_map(my_list, 4)
print(new_list)
print(my_list)

guillaume@ubuntu:~/$ ./11-main.py
[4, 8, 12, 16, 24]
[1, 2, 3, 4, 6]
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-more_data_structures`
-   File: `11-multiply_list_map.py`

**💡 Solution — `11-multiply_list_map.py`**

```python
#!/usr/bin/python3
def multiply_list_map(my_list=[], number=0):
    return list(map(lambda x: x * number, my_list))
```
### 12. Roman to Integer

__Technical interview preparation__: 

- You are not allowed to google anything
- Whiteboard first


Create a function `def roman_to_int(roman_string):` that converts a [Roman numeral](https://en.wikipedia.org/wiki/Roman_numerals) to an integer.

- You can assume the number will be between 1 to 3999.
- `def roman_to_int(roman_string)` must return an integer
- If the `roman_string` is not a string or `None`, return 0

```
guillaume@ubuntu:~/$ cat 12-main.py
#!/usr/bin/python3
""" Roman to Integer test file
"""
roman_to_int = __import__('12-roman_to_int').roman_to_int

roman_number = "X"
print("{} = {}".format(roman_number, roman_to_int(roman_number)))

roman_number = "VII"
print("{} = {}".format(roman_number, roman_to_int(roman_number)))

roman_number = "IX"
print("{} = {}".format(roman_number, roman_to_int(roman_number)))

roman_number = "LXXXVII"
print("{} = {}".format(roman_number, roman_to_int(roman_number)))

roman_number = "DCCVII"
print("{} = {}".format(roman_number, roman_to_int(roman_number)))

guillaume@ubuntu:~/$ ./12-main.py
X = 10
VII = 7
IX = 9
LXXXVII = 87
DCCVII = 707
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-more_data_structures`
-   File: `12-roman_to_int.py`

**💡 Solution — `12-roman_to_int.py`**

```python
#!/usr/bin/python3
"""Module for converting Roman numerals to integers."""


def roman_to_int(roman_string):
    """
    Convert a Roman numeral to an integer.

    Args:
        roman_string (str): A string of Roman numerals.

    Returns:
        int: The integer representation of the Roman numeral.
             Returns 0 if roman_string is None or not a string.
    """
    if not isinstance(roman_string, str) or roman_string is None:
        return 0

    roman_map = {
        "I": 1,
        "V": 5,
        "X": 10,
        "L": 50,
        "C": 100,
        "D": 500,
        "M": 1000,
    }

    result = 0
    prev_value = 0

    for char in reversed(roman_string):
        value = roman_map.get(char, 0)
        if value < prev_value:
            result -= value
        else:
            result += value
        prev_value = value

    return result
```

<!-- solution -->
