# Python - Inheritance

> Holberton · projet #2127 · **Foundations v2.1 - Part 2**  
> https://intranet.hbtn.io/projects/2127

## Resources

**Read or watch**:

- [Inheritance](https://docs.python.org/3/tutorial/classes.html#inheritance) 
- [Multiple inheritance](https://docs.python.org/3/tutorial/classes.html#multiple-inheritance) 
- [Inheritance in Python](https://www.packtpub.com/en-us/learning/how-to-tutorials/inheritance-python/) 
- [Learn to Program 10 : Inheritance Magic Methods](https://www.youtube.com/watch?v=d8kCdLCi6Lk) 

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- What is a superclass, baseclass or parentclass
- What is a subclass
- How to list all attributes and methods of a class or instance
- When can an instance have new attributes
- How to inherit class from another
- How to define a class with multiple base classes 
- What is the default class every class inherit from
- How to override a method or attribute inherited from the base class
- Which attributes or methods are available by heritage to subclasses
- What is the purpose of inheritance
- What are, when and how to use `isinstance`, `issubclass`, `type` and `super` built-in functions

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
- All your classes should have a documentation (`python3 -c 'print(__import__("my_module").MyClass.__doc__)' `)
- All your functions (inside and outside a class) should have a documentation (`python3 -c 'print(__import__("my_module").my_function.__doc__)' ` and `python3 -c 'print(__import__("my_module").MyClass.my_function.__doc__)' `)
- A documentation is not a simple word, it's a real sentence explaining what's the purpose of the module, class or method (the length of it will be verified)
- We strongly encourage you to work together on test cases, so that you don't miss any edge case

### Documentation

- Do not use the words `import` or `from` inside your comments, the checker will think you are trying to import some modules


---

## Tasks

### 0. Lookup

Write a function that returns the list of available attributes and methods of an object:

- Prototype: `def lookup(obj):`
- Returns a `list` object
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 0-main.py
#!/usr/bin/python3
lookup = __import__('0-lookup').lookup

class MyClass1(object):
    pass

class MyClass2(object):
    my_attr1 = 3
    def my_meth(self):
        pass

print(lookup(MyClass1))
print(lookup(MyClass2))
print(lookup(int))

guillaume@ubuntu:~/$ ./0-main.py
['__class__', '__delattr__', '__dict__', '__dir__', '__doc__', '__eq__', '__format__', '__ge__', '__getattribute__', '__gt__', '__hash__', '__init__', '__le__', '__lt__', '__module__', '__ne__', '__new__', '__reduce__', '__reduce_ex__', '__repr__', '__setattr__', '__sizeof__', '__str__', '__subclasshook__', '__weakref__']
['__class__', '__delattr__', '__dict__', '__dir__', '__doc__', '__eq__', '__format__', '__ge__', '__getattribute__', '__gt__', '__hash__', '__init__', '__le__', '__lt__', '__module__', '__ne__', '__new__', '__reduce__', '__reduce_ex__', '__repr__', '__setattr__', '__sizeof__', '__str__', '__subclasshook__', '__weakref__', 'my_attr1', 'my_meth']
['__abs__', '__add__', '__and__', '__bool__', '__ceil__', '__class__', '__delattr__', '__dir__', '__divmod__', '__doc__', '__eq__', '__float__', '__floor__', '__floordiv__', '__format__', '__ge__', '__getattribute__', '__getnewargs__', '__gt__', '__hash__', '__index__', '__init__', '__int__', '__invert__', '__le__', '__lshift__', '__lt__', '__mod__', '__mul__', '__ne__', '__neg__', '__new__', '__or__', '__pos__', '__pow__', '__radd__', '__rand__', '__rdivmod__', '__reduce__', '__reduce_ex__', '__repr__', '__rfloordiv__', '__rlshift__', '__rmod__', '__rmul__', '__ror__', '__round__', '__rpow__', '__rrshift__', '__rshift__', '__rsub__', '__rtruediv__', '__rxor__', '__setattr__', '__sizeof__', '__str__', '__sub__', '__subclasshook__', '__truediv__', '__trunc__', '__xor__', 'bit_length', 'conjugate', 'denominator', 'from_bytes', 'imag', 'numerator', 'real', 'to_bytes']
guillaume@ubuntu:~/$ 
```

**No test cases needed**

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-inheritance`
-   File: `0-lookup.py`

**💡 Solution — `0-lookup.py`**

```python
#!/usr/bin/python3
"""Module that returns the list of available attributes and methods of an object"""

def lookup(obj):
    """Returns the list of available attributes and methods of an object"""
    return dir(obj)
```
### 1. My list

Write a class `MyList` that inherits from `list`:

- Public instance method: `def print_sorted(self):` that prints the list, but sorted (ascending sort)
- You can assume that all the elements of the list will be of type `int`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 1-main.py
#!/usr/bin/python3
MyList = __import__('1-my_list').MyList

my_list = MyList()
my_list.append(1)
my_list.append(4)
my_list.append(2)
my_list.append(3)
my_list.append(5)
print(my_list)
my_list.print_sorted()
print(my_list)

guillaume@ubuntu:~/$ ./1-main.py
[1, 4, 2, 3, 5]
[1, 2, 3, 4, 5]
[1, 4, 2, 3, 5]
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-inheritance`
-   File: `1-my_list.py, tests/1-my_list.txt`

**💡 Solution — `1-my_list.py`**

```python
#!/usr/bin/python3
"""Defines an inherited list class MyList."""

class MyList(list):
    """A subclass of list that prints a sorted list."""

    def print_sorted(self):
        """Prints the list, but sorted (ascending sort)."""
        print(sorted(self))
```

**💡 Solution — `tests/1-my_list.txt`**

```
===========================
Test file for 1-my_list.py
===========================

Importing the class:
    >>> MyList = __import__('1-my_list').MyList

Test 1: Basic list with positive integers
    >>> my_list = MyList()
    >>> my_list.append(1)
    >>> my_list.append(4)
    >>> my_list.append(2)
    >>> my_list.append(3)
    >>> my_list.append(5)
    >>> print(my_list)
    [1, 4, 2, 3, 5]
    >>> my_list.print_sorted()
    [1, 2, 3, 4, 5]
    >>> print(my_list)
    [1, 4, 2, 3, 5]

Test 2: List with negative integers
    >>> my_list = MyList()
    >>> my_list.append(-1)
    >>> my_list.append(-4)
    >>> my_list.append(-2)
    >>> my_list.print_sorted()
    [-4, -2, -1]

Test 3: List with mixed positive and negative integers
    >>> my_list = MyList()
    >>> my_list.append(1)
    >>> my_list.append(-3)
    >>> my_list.append(5)
    >>> my_list.append(-7)
    >>> my_list.append(0)
    >>> my_list.print_sorted()
    [-7, -3, 0, 1, 5]

Test 4: Empty list
    >>> my_list = MyList()
    >>> my_list.print_sorted()
    []

Test 5: List with one element
    >>> my_list = MyList()
    >>> my_list.append(42)
    >>> my_list.print_sorted()
    [42]

Test 6: List already sorted
    >>> my_list = MyList()
    >>> my_list.append(1)
    >>> my_list.append(2)
    >>> my_list.append(3)
    >>> my_list.print_sorted()
    [1, 2, 3]

Test 7: List sorted in reverse order
    >>> my_list = MyList()
    >>> my_list.append(5)
    >>> my_list.append(4)
    >>> my_list.append(3)
    >>> my_list.append(2)
    >>> my_list.append(1)
    >>> my_list.print_sorted()
    [1, 2, 3, 4, 5]

Test 8: List with duplicate values
    >>> my_list = MyList()
    >>> my_list.append(3)
    >>> my_list.append(1)
    >>> my_list.append(3)
    >>> my_list.append(2)
    >>> my_list.append(1)
    >>> my_list.print_sorted()
    [1, 1, 2, 3, 3]

Test 9: List initialized with values
    >>> my_list = MyList([3, 1, 2])
    >>> my_list.print_sorted()
    [1, 2, 3]

Test 10: Verify MyList is a subclass of list
    >>> my_list = MyList()
    >>> isinstance(my_list, list)
    True

Test 11: Verify the object has the print_sorted method
    >>> my_list = MyList()
    >>> hasattr(my_list, 'print_sorted')
    True

Test 12: List with large numbers
    >>> my_list = MyList()
    >>> my_list.append(1000000)
    >>> my_list.append(1)
    >>> my_list.append(500000)
    >>> my_list.print_sorted()
    [1, 500000, 1000000]

Test 13: List with zeros
    >>> my_list = MyList()
    >>> my_list.append(0)
    >>> my_list.append(0)
    >>> my_list.append(0)
    >>> my_list.print_sorted()
    [0, 0, 0]
```
### 2. Exact same object

Write a function that returns `True` if the object is _exactly_ an instance of the specified class ; otherwise `False`.

- Prototype: `def is_same_class(obj, a_class):`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 2-main.py
#!/usr/bin/python3
is_same_class = __import__('2-is_same_class').is_same_class

a = 1
if is_same_class(a, int):
    print("{} is an instance of the class {}".format(a, int.__name__))
if is_same_class(a, float):
    print("{} is an instance of the class {}".format(a, float.__name__))
if is_same_class(a, object):
    print("{} is an instance of the class {}".format(a, object.__name__))

guillaume@ubuntu:~/$ ./2-main.py
1 is an instance of the class int
guillaume@ubuntu:~/$ 
```

**No test cases needed**

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-inheritance`
-   File: `2-is_same_class.py`

**💡 Solution — `2-is_same_class.py`**

```python
#!/usr/bin/python3
"""Module that defines a function to check if an object is exactly
an instance of a specified class."""


def is_same_class(obj, a_class):
    """Check if an object is exactly an instance of a specified class.

    Args:
        obj: The object to check.
        a_class: The class to compare with.

    Returns:
        bool: True if obj is exactly an instance of a_class, False otherwise.
    """
    if isinstance(obj, a_class):
        return True
    else:
        return False
```
### 3. Same class or inherit from

Write a function that returns `True` if the object is an instance of, or if the object is an instance of a class that inherited from, the specified class ; otherwise `False`.

- Prototype: `def is_kind_of_class(obj, a_class):`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 3-main.py
#!/usr/bin/python3
is_kind_of_class = __import__('3-is_kind_of_class').is_kind_of_class

a = 1
if is_kind_of_class(a, int):
    print("{} comes from {}".format(a, int.__name__))
if is_kind_of_class(a, float):
    print("{} comes from {}".format(a, float.__name__))
if is_kind_of_class(a, object):
    print("{} comes from {}".format(a, object.__name__))

guillaume@ubuntu:~/$ ./3-main.py
1 comes from int
1 comes from object
guillaume@ubuntu:~/$ 
```

**No test cases needed**

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-inheritance`
-   File: `3-is_kind_of_class.py`

**💡 Solution — `3-is_kind_of_class.py`**

```python
#!/usr/bin/python3
"""Module that checks if an object is an instance of a specified class."""


def is_kind_of_class(obj, a_class):
    """Check if object is an instance of, or inherited from, a class.

    Args:
        obj: The object to check.
        a_class: The class to compare against.

    Returns:
        True if obj is an instance of a_class or a class that inherited
        from a_class, False otherwise.
    """
    return isinstance(obj, a_class)
```
### 4. Only sub class of

Write a function that returns `True` if the object is an instance of a class that inherited (directly or indirectly) from the specified class ; otherwise `False`.

- Prototype: `def inherits_from(obj, a_class):`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 4-main.py
#!/usr/bin/python3
inherits_from = __import__('4-inherits_from').inherits_from

a = True
if inherits_from(a, int):
    print("{} inherited from class {}".format(a, int.__name__))
if inherits_from(a, bool):
    print("{} inherited from class {}".format(a, bool.__name__))
if inherits_from(a, object):
    print("{} inherited from class {}".format(a, object.__name__))

guillaume@ubuntu:~/$ ./4-main.py
True inherited from class int
True inherited from class object
guillaume@ubuntu:~/$ 
```

**No test cases needed**

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-inheritance`
-   File: `4-inherits_from.py`

**💡 Solution — `4-inherits_from.py`**

```python
#!/usr/bin/python3
"""Module that defines functions and classes."""


def inherits_from(obj, a_class):
    """Function description.

    Args:
        obj: Description of obj.
        a_class: Description of a_class.

    Returns:
        Return value description.
    """
    return isinstance(obj, a_class) and not isinstance(obj, a_class)
```
### 5. Geometry module

Write an empty class `BaseGeometry`.

- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 5-main.py
#!/usr/bin/python3
BaseGeometry = __import__('5-base_geometry').BaseGeometry

bg = BaseGeometry()

print(bg)
print(dir(bg))
print(dir(BaseGeometry))

guillaume@ubuntu:~/$ ./5-main.py
<5-base_geometry.BaseGeometry object at 0x7f2050c69208>
['__class__', '__delattr__', '__dict__', '__dir__', '__doc__', '__eq__', '__format__', '__ge__', '__getattribute__', '__gt__', '__hash__', '__init__', '__le__', '__lt__', '__module__', '__ne__', '__new__', '__reduce__', '__reduce_ex__', '__repr__', '__setattr__', '__sizeof__', '__str__', '__subclasshook__', '__weakref__']
['__class__', '__delattr__', '__dict__', '__dir__', '__doc__', '__eq__', '__format__', '__ge__', '__getattribute__', '__gt__', '__hash__', '__init__', '__le__', '__lt__', '__module__', '__ne__', '__new__', '__reduce__', '__reduce_ex__', '__repr__', '__setattr__', '__sizeof__', '__str__', '__subclasshook__', '__weakref__']
guillaume@ubuntu:~/$ 
```

**No test cases needed**

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-inheritance`
-   File: `5-base_geometry.py`

**💡 Solution — `5-base_geometry.py`**

```python
#!/usr/bin/python3
"""Module that defines the BaseGeometry class."""


class BaseGeometry:
    """An empty base geometry class."""

    pass
```
### 6. Improve Geometry

Write a class `BaseGeometry` (based on `5-base_geometry.py`).

- Public instance method: `def area(self):` that raises an `Exception` with the message `area() is not implemented`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 6-main.py
#!/usr/bin/python3
BaseGeometry = __import__('6-base_geometry').BaseGeometry

bg = BaseGeometry()

try:
    print(bg.area())
except Exception as e:
    print("[{}] {}".format(e.__class__.__name__, e))

guillaume@ubuntu:~/$ ./6-main.py
[Exception] area() is not implemented
guillaume@ubuntu:~/$ 
```

**No test cases needed**

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-inheritance`
-   File: `6-base_geometry.py`

**💡 Solution — `6-base_geometry.py`**

```python
#!/usr/bin/python3
"""Module that defines the BaseGeometry class."""


class BaseGeometry:
    """A base class for geometry operations."""

    def area(self):
        """Calculate the area of the geometry.

        Raises:
            Exception: Always raises an exception indicating area() is not
                implemented.
        """
        raise Exception("area() is not implemented")
```
### 7. Integer validator

Write a class `BaseGeometry` (based on `6-base_geometry.py`).

- Public instance method: `def area(self):` that raises an `Exception` with the message `area() is not implemented`
- Public instance method: `def integer_validator(self, name, value):` that validates `value`:
  - you can assume `name` is always a string
  - if `value` is not an integer: raise a `TypeError` exception, with the message `<name> must be an integer`
  - if `value` is less or equal to 0: raise a `ValueError` exception with the message `<name> must be greater than 0`
- You are not allowed to import any module

```
guillaume@ubuntu:~/$ cat 7-main.py
#!/usr/bin/python3
BaseGeometry = __import__('7-base_geometry').BaseGeometry

bg = BaseGeometry()

bg.integer_validator("my_int", 12)
bg.integer_validator("width", 89)

try:
    bg.integer_validator("name", "John")
except Exception as e:
    print("[{}] {}".format(e.__class__.__name__, e))

try:
    bg.integer_validator("age", 0)
except Exception as e:
    print("[{}] {}".format(e.__class__.__name__, e))

try:
    bg.integer_validator("distance", -4)
except Exception as e:
    print("[{}] {}".format(e.__class__.__name__, e))

guillaume@ubuntu:~/$ ./7-main.py
[TypeError] name must be an integer
[ValueError] age must be greater than 0
[ValueError] distance must be greater than 0
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-inheritance`
-   File: `7-base_geometry.py, tests/7-base_geometry.txt`

**💡 Solution — `7-base_geometry.py`**

```python
#!/usr/bin/python3
"""Module that defines the BaseGeometry class."""


class BaseGeometry:
    """A base class for geometry operations."""

    def area(self):
        """Calculate the area of the geometry.

        Raises:
            Exception: This method is not implemented.
        """
        raise Exception("area() is not implemented")

    def integer_validator(self, name, value):
        """Validate that a value is a positive integer.

        Args:
            name (str): The name of the value being validated.
            value (int): The value to validate.

        Raises:
            TypeError: If value is not an integer.
            ValueError: If value is less than or equal to 0.
        """
        if not isinstance(value, int) or isinstance(value, bool):
            raise TypeError("{} must be an integer".format(name))
        if value <= 0:
            raise ValueError("{} must be greater than 0".format(name))
```

**💡 Solution — `tests/7-base_geometry.txt`**

```
The ``7-base_geometry`` module
================================

Using ``BaseGeometry``
----------------------

Import the class:

    >>> BaseGeometry = __import__('7-base_geometry').BaseGeometry

Now test it:

Creating an instance:

    >>> bg = BaseGeometry()

Testing area() method - should raise an Exception:

    >>> bg.area()
    Traceback (most recent call last):
    ...
    Exception: area() is not implemented

Testing integer_validator() with valid integers:

    >>> bg.integer_validator("my_int", 12)

    >>> bg.integer_validator("width", 89)

    >>> bg.integer_validator("age", 1)

    >>> bg.integer_validator("distance", 100)

Testing integer_validator() with invalid types:

    >>> bg.integer_validator("name", "John")
    Traceback (most recent call last):
    ...
    TypeError: name must be an integer

    >>> bg.integer_validator("age", 0)
    Traceback (most recent call last):
    ...
    ValueError: age must be greater than 0

    >>> bg.integer_validator("distance", -4)
    Traceback (most recent call last):
    ...
    ValueError: distance must be greater than 0

    >>> bg.integer_validator("average", 7.8)
    Traceback (most recent call last):
    ...
    TypeError: average must be an integer

    >>> bg.integer_validator("average", None)
    Traceback (most recent call last):
    ...
    TypeError: average must be an integer

    >>> bg.integer_validator("average", [1, 2, 3])
    Traceback (most recent call last):
    ...
    TypeError: average must be an integer

    >>> bg.integer_validator("average", (1,))
    Traceback (most recent call last):
    ...
    TypeError: average must be an integer

    >>> bg.integer_validator("average", {1, 2})
    Traceback (most recent call last):
    ...
    TypeError: average must be an integer

    >>> bg.integer_validator("average", True)
    Traceback (most recent call last):
    ...
    TypeError: average must be an integer

Testing with missing arguments:

    >>> bg.integer_validator()
    Traceback (most recent call last):
    ...
    TypeError: integer_validator() missing 2 required positional arguments: 'name' and 'value'

    >>> bg.integer_validator("age")
    Traceback (most recent call last):
    ...
    TypeError: integer_validator() missing 1 required positional argument: 'value'

Testing area() with arguments:

    >>> bg.area(5)
    Traceback (most recent call last):
    ...
    TypeError: area() takes 1 positional argument but 2 were given

Testing with extra arguments:

    >>> bg.integer_validator("age", 1, 2)
    Traceback (most recent call last):
    ...
    TypeError: integer_validator() takes 3 positional arguments but 4 were given

Testing with dictionary:

    >>> bg.integer_validator("age", {"key": "value"})
    Traceback (most recent call last):
    ...
    TypeError: age must be an integer
```
### 8. Rectangle

Write a class `Rectangle` that inherits from `BaseGeometry` (`7-base_geometry.py`).

- Instantiation with `width` and `height`: `def __init__(self, width, height):`
  - `width` and `height` must be private. No getter or setter
  - `width` and `height` must be positive integers, validated by `integer_validator`

```
guillaume@ubuntu:~/$ cat 8-main.py
#!/usr/bin/python3
Rectangle = __import__('8-rectangle').Rectangle

r = Rectangle(3, 5)

print(r)
print(dir(r))

try:
    print("Rectangle: {} - {}".format(r.width, r.height))
except Exception as e:
    print("[{}] {}".format(e.__class__.__name__, e))

try:
    r2 = Rectangle(4, True)
except Exception as e:
    print("[{}] {}".format(e.__class__.__name__, e))

guillaume@ubuntu:~/$ ./8-main.py
<8-rectangle.Rectangle object at 0x7f6f488f7eb8>
['_Rectangle__height', '_Rectangle__width', '__class__', '__delattr__', '__dict__', '__dir__', '__doc__', '__eq__', '__format__', '__ge__', '__getattribute__', '__gt__', '__hash__', '__init__', '__le__', '__lt__', '__module__', '__ne__', '__new__', '__reduce__', '__reduce_ex__', '__repr__', '__setattr__', '__sizeof__', '__str__', '__subclasshook__', '__weakref__', 'area', 'integer_validator']
[AttributeError] 'Rectangle' object has no attribute 'width'
[TypeError] height must be an integer
guillaume@ubuntu:~/$ 
```

**No test cases needed**

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-inheritance`
-   File: `8-rectangle.py`

**💡 Solution — `8-rectangle.py`**

```python
#!/usr/bin/python3
"""Module that defines the Rectangle class."""


BaseGeometry = __import__("7-base_geometry").BaseGeometry


class Rectangle(BaseGeometry):
    """Rectangle class that inherits from BaseGeometry.

    Attributes:
        __width (int): The width of the rectangle (private).
        __height (int): The height of the rectangle (private).
    """

    def __init__(self, width, height):
        """Initialize a new Rectangle instance.

        Args:
            width (int): The width of the rectangle.
            height (int): The height of the rectangle.
        """
        self.integer_validator("width", width)
        self.__width = width
        self.integer_validator("height", height)
        self.__height = height
```
### 9. Full rectangle

Write a class `Rectangle` that inherits from `BaseGeometry` (`7-base_geometry.py`).
(task based on `8-rectangle.py`)

- Instantiation with `width` and `height`: `def __init__(self, width, height):`:
  - `width` and `height` must be private. No getter or setter
  - `width` and `height` must be positive integers validated by `integer_validator`
- the `area()` method must be implemented
- `print()` should print, and `str()` should return, the following rectangle description: `[Rectangle] <width>/<height>`

```
guillaume@ubuntu:~/$ cat 9-main.py
#!/usr/bin/python3
Rectangle = __import__('9-rectangle').Rectangle

r = Rectangle(3, 5)

print(r)
print(r.area())

guillaume@ubuntu:~/$ ./9-main.py
[Rectangle] 3/5
15
guillaume@ubuntu:~/$ 
```

**No test cases needed**

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-inheritance`
-   File: `9-rectangle.py`

**💡 Solution — `9-rectangle.py`**

```python
#!/usr/bin/python3
"""Module that defines a Rectangle class."""


BaseGeometry = __import__("7-base_geometry").BaseGeometry


class Rectangle(BaseGeometry):
    """Rectangle class that inherits from BaseGeometry.

    Attributes:
        __width (int): The width of the rectangle.
        __height (int): The height of the rectangle.
    """

    def __init__(self, width, height):
        """Initialize a new Rectangle.

        Args:
            width (int): The width of the rectangle.
            height (int): The height of the rectangle.
        """
        self.integer_validator("width", width)
        self.integer_validator("height", height)
        self.__width = width
        self.__height = height

    def area(self):
        """Calculate and return the area of the rectangle.

        Returns:
            int: The area of the rectangle.
        """
        return self.__width * self.__height

    def __str__(self):
        """Return the string representation of the rectangle.

        Returns:
            str: The rectangle description in format [Rectangle] <width>/<height>.
        """
        return "[Rectangle] {}/{}".format(self.__width, self.__height)
```
### 10. Square #1

Write a class `Square` that inherits from `Rectangle` (`9-rectangle.py`):

- Instantiation with `size`: `def __init__(self, size):`:
  - `size` must be private. No getter or setter
  - `size` must be a positive integer, validated by `integer_validator`
- the `area()` method must be implemented

```
guillaume@ubuntu:~/$ cat 10-main.py
#!/usr/bin/python3
Square = __import__('10-square').Square

s = Square(13)

print(s)
print(s.area())

guillaume@ubuntu:~/$ ./10-main.py
[Rectangle] 13/13
169
guillaume@ubuntu:~/$ 
```

**No test cases needed**

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-inheritance`
-   File: `10-square.py`

**💡 Solution — `10-square.py`**

```python
#!/usr/bin/python3
"""Defines a Square class that inherits from Rectangle."""
Rectangle = __import__("9-rectangle").Rectangle


class Square(Rectangle):
    """Represents a square.

    Inherits from Rectangle class.
    """

    def __init__(self, size):
        """Initializes a square.

        Args:
            size (int): The size of the square sides.
        """
        self.integer_validator("size", size)
        super().__init__(size, size)
        self.__size = size
```
### 11. Square #2

Write a class `Square` that inherits from `Rectangle` (`9-rectangle.py`).
(task based on `10-square.py`).

- Instantiation with `size`: `def __init__(self, size):`:
  - `size` must be private. No getter or setter
  - `size` must be a positive integer, validated by `integer_validator`
- the `area()` method must be implemented
- `print()` should print, and `str()` should return, the square description: `[Square] <width>/<height>`

```
guillaume@ubuntu:~/$ cat 11-main.py
#!/usr/bin/python3
Square = __import__('11-square').Square

s = Square(13)

print(s)
print(s.area())

guillaume@ubuntu:~/$ ./11-main.py
[Square] 13/13
169
guillaume@ubuntu:~/$ 
```

**No test cases needed**

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-inheritance`
-   File: `11-square.py`

**💡 Solution — `11-square.py`**

```python
#!/usr/bin/python3
"""Module for Square class that inherits from Rectangle."""
Rectangle = __import__("9-rectangle").Rectangle


class Square(Rectangle):
    """Square class that inherits from Rectangle."""

    def __init__(self, size):
        """Initialize square.

        Args:
            size (int): Size of the square.
        """
        self.integer_validator("size", size)
        self.__size = size
        super().__init__(size, size)

    def __str__(self):
        """Return string representation of square."""
        return f"[Square] {self.__size}/{self.__size}"
```

<!-- solution -->
