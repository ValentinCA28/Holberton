# Python - Abstract Classes and Interfaces

> Holberton · projet #3104 · **Foundations v2.1 - Part 2**  
> https://intranet.hbtn.io/projects/3104

## Python OOP - Abtract Class, Interface, Subclassing 

### Introduction:
Welcome to this set of exercises aimed at honing your understanding and application of Object-Oriented Programming (OOP) concepts in Python. Through these exercises, you will delve into abstract classes, interfaces, duck typing, and subclassing standard base classes among other crucial OOP concepts. By the end of these exercises, you should be proficient in employing OOP principles to design, implement, and test Python programs.

### Learning Objectives:
1. **Abstract Classes:** Understand and apply abstract classes to define common interfaces while enforcing certain levels of class completeness.
2. **Interfaces and Duck Typing:** Grasp the concept of interfaces and duck typing to ensure that objects adhere to a specific contract or protocol.
3. **Subclassing Standard Base Classes:** Learn to extend standard base classes like lists, dictionaries, and iterators to create custom data structures with specialized behavior.
4. **Method Overriding:** Employ method overriding to alter or enhance the behavior of base class methods.
5. **Multiple Inheritance:** Understand and apply multiple inheritance to form complex relationships between classes.
6. **Mixins:** Utilize mixins to compose behavior across unrelated classes.

### Resources:

- [Python 3 Object-Oriented Programming](https://docs.python.org/3/tutorial/classes.html)
- [ABC — Abstract Base Classes](https://docs.python.org/3/library/abc.html)
- [Real Python - Object-Oriented Programming (OOP) in Python 3](https://realpython.com/python3-object-oriented-programming/)
- [Corey Schafer - OOP Playlist](https://www.youtube.com/playlist?list=PL-osiE80TeTsqhIuOqKhwlXsIBIdSeYtc&cbrd=1&ucbcb=1)
- [sentdex - Python OOP Tutorial](https://www.youtube.com/playlist?list=PLQVvvaa0QuDfhTF3Zfyzc_yD-Mq9iTp4G&cbrd=1&ucbcb=1)

The above resources provide a mix of reading material, interactive exercises, and video tutorials to cater to different learning styles. It's recommended to go through these resources to build a solid understanding of OOP concepts in Python before attempting the exercises.


---

## Tasks

### 0. Abstract Animal Class and its Subclasses

### Background:

In object-oriented programming, Abstract Base Classes (ABCs) ensure that derived classes implement specific methods from the base class. This provides a blueprint for creating and structuring derived classes. Python's `ABC` package facilitates the creation of abstract base classes.

### Objective:

1. Create an abstract class named `Animal` using the `ABC` package. This class should have an abstract method called `sound`.
2. Create two subclasses of `Animal`: `Dog` and `Cat`. Implement the `sound` method in each subclass to return the strings “Bark” and “Meow” respectively.

### Resources:

- Python `ABC` documentation: [https://docs.python.org/3/library/abc.html](https://docs.python.org/3/library/abc.html)

### Instructions:

1. **Setting up the Abstract Class**:
   - Import the necessary components from the `abc` module.
   - Define the `Animal` class, ensuring it inherits from `ABC` to mark it as abstract.
   - Inside the `Animal` class, declare an abstract method named `sound` using the `@abstractmethod` decorator.

2. **Implementing the Subclasses**:
   - Create a subclass named `Dog` that inherits from the `Animal` class.
     - Implement the `sound` method in the `Dog` class to return the string “Bark”.
   - Similarly, create a subclass named `Cat` that also inherits from the `Animal` class.
     - Implement the `sound` method in the `Cat` class to return the string “Meow”.


**Hints**:

- The abstract method in the base class doesn't have a body. You need to provide the implementation in the subclasses.
- If you try to instantiate a class that hasn't implemented all of its abstract methods, Python will raise a `TypeError`.

```
$ cat main_00_abc.py 
#!/usr/bin/env python3
from task_00_abc import Animal, Dog, Cat

bobby = Dog()
garfield = Cat()

print(bobby.sound())
print(garfield.sound())

animal = Animal()
print(animal.sound())

$ ./main_00_abc.py 
Bark
Meow
Traceback (most recent call last):
  File "main_00_abc.py", line 10, in <module>
    animal = Animal()
TypeError: Can't instantiate abstract class Animal with abstract method sound
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-abc`
-   File: `task_00_abc.py`

**💡 Solution — `task_00_abc.py`**

```python
#!/user/bin/bash/python3
"""Module that defines functions and classes."""


from abc import ABC, abstractmethod


class Animal(ABC):

    @abstractmethod
    def sound(self):
        """Function description.

        Returns:
            Return value description.
        """
        pass


class Dog(Animal):
    def sound(self):
        """Function description.

        Returns:
            Return value description.
        """
        return ("Bark")


class Cat(Animal):
    def sound(self):
        """Function description.

        Returns:
            Return value description.
        """
        return ("Meow")
```
### 1. Shapes, Interfaces, and Duck Typing

### Background:

Python employs a concept called "duck typing," which is concerned with the semantics of objects rather than their inheritance hierarchy. If an object behaves like a duck (i.e., has all the methods and properties of a duck), then it's considered a duck, regardless of its actual class. This concept allows for flexible and dynamic polymorphism. 

In this exercise, we'll use abstract base classes to design a blueprint for shapes and use duck typing to handle objects of different shapes uniformly.

### Objective:

1. Create an abstract class named `Shape` with two abstract methods: `area` and `perimeter`.
2. Implement two concrete classes: `Circle` and `Rectangle`, both inheriting from `Shape`. Each class should provide implementations for the `area` and `perimeter` methods.
3. Write a standalone function named `shape_info` that accepts an object of type `Shape` (by duck typing) and prints its area and perimeter.
4. Test the `shape_info` function with instances of both `Circle` and `Rectangle`.

### Resources:

- Python `ABC` documentation: [https://docs.python.org/3/library/abc.html](https://docs.python.org/3/library/abc.html)
- Concept of Duck Typing: [https://realpython.com/lessons/duck-typing/](https://realpython.com/lessons/duck-typing/)

### Instructions:

1. **Shape Abstract Class**:
   - Define an abstract class `Shape` using the `ABC` package.
   - Within `Shape`, declare two abstract methods: `area` and `perimeter`.

2. **Circle and Rectangle Classes**:
   - Create a `Circle` class that inherits from `Shape`. The constructor (`__init__`) should accept a radius. Implement the `area` and `perimeter` methods.
   - Create a `Rectangle` class, also inheriting from `Shape`. Its constructor should accept the width and height. Implement the `area` and `perimeter` methods.

3. **shape_info Function**:
   - Define a function named `shape_info` that takes a single argument.
   - Without explicitly checking the type of the argument, call its `area` and `perimeter` methods (relying on duck typing).
   - Print the area and perimeter of the shape passed to the function.

4. **Testing**:
   - Instantiate a `Circle` and a `Rectangle`.
   - Pass each object to the `shape_info` function and observe the output.

**Hints**:

- While Python doesn't enforce interfaces in the same way as statically-typed languages, abstract base classes provide a mechanism to ensure certain methods are implemented in subclasses.
- Duck typing in the `shape_info` function implies that you shouldn't use `isinstance` checks. Instead, trust that the passed object adheres to the `Shape` interface.

```
$ cat main_01_duck_typing.py 
#!/usr/bin/env python3
from task_01_duck_typing import Circle, Rectangle, shape_info

circle = Circle(radius=5)
rectangle = Rectangle(width=4, height=7)

shape_info(circle)
shape_info(rectangle)

$ ./main_01_duck_typing.py 
Area: 78.53981633974483
Perimeter: 31.41592653589793
Area: 28
Perimeter: 22
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-abc`
-   File: `task_01_duck_typing.py`

**💡 Solution — `task_01_duck_typing.py`**

```python
#!/usr/bin/bash/python3
"""Module that defines functions and classes."""


from abc import ABC, abstractmethod
import math


class Shape(ABC):

    @abstractmethod
    def area(self):
        """Function description.

        Returns:
            Return value description.
        """
        pass

    @abstractmethod
    def perimeter(self):
        """Function description.

        Returns:
            Return value description.
        """
        pass


class Circle(Shape):
    def __init__(self, radius):
        """Function description.

        Args:
            radius: Description of radius.

        Returns:
            Return value description.
        """
        self.radius = radius

    def area(self):
        """Function description.

        Returns:
            Return value description.
        """
        return math.pi * (self.radius ** 2)

    def perimeter(self):
        """Function description.

        Returns:
            Return value description.
        """
        return math.pi * (2 * self.radius)


class Rectangle(Shape):
    def __init__(self, width, height):
        """Function description.

        Args:
            width: Description of width.
            height: Description of height.

        Returns:
            Return value description.
        """
        self.width = width
        self.height = height

    def area(self):
        """Function description.

        Returns:
            Return value description.
        """
        return self.height * self.width

    def perimeter(self):
        """Function description.

        Returns:
            Return value description.
        """
        return (self.height + self.width) * 2


def shape_info(shape):
    """Function description.

    Args:
        shape: Description of shape.

    Returns:
        Return value description.
    """
    print("Area: {}".format(shape.area()))
    print("Perimeter: {}".format(shape.perimeter()))
```
### 2. Extending the Python List with Notifications

### Background:

In Python, you can extend built-in classes to add or modify behavior. The `list` class provides a collection of methods and functionalities that handle list operations. By extending the `list` class, you can provide custom behaviors while retaining the original functionalities.

### Objective:

Create a class named `VerboseList` that extends the Python `list` class. This custom class should print a notification message every time an item is added (using the `append` or `extend` methods) or removed (using the `remove` or `pop` methods).

### Instructions:

1. **Setting up the VerboseList Class**:
   - Define a class `VerboseList` that inherits from the built-in `list` class.
   - Within `VerboseList`, override the methods that modify the list: `append`, `extend`, `remove`, and `pop`.

2. **Implementing Notifications**:
   - For the `append` method: After adding the item to the list, print a message like "Added [item] to the list."
   - For the `extend` method: After extending the list, print a message like "Extended the list with [x] items." where [x] is the number of items added.
   - For the `remove` method: Before removing the item from the list, print a message like "Removed [item] from the list."
   - For the `pop` method: Before popping the item from the list, print a message like "Popped [item] from the list." If the index is not specified, default behavior is to pop the last item.

3. **Testing**:
   - Instantiate a `VerboseList` object.
   - Test all the overridden methods (`append`, `extend`, `remove`, and `pop`) and ensure that the appropriate messages are printed for each operation.

**Hints**:

- Remember to call the original method of the `list` class using the `super()` function to ensure that the original functionality is retained. For example, for `append`: `super().append(item)`.
- Think about edge cases, such as trying to remove an item that doesn't exist in the list.

```
$ cat main_02_verboselist.py 
#!/usr/bin/env python3
from task_02_verboselist import VerboseList

vl = VerboseList([1, 2, 3])
vl.append(4)
vl.extend([5, 6])
vl.remove(2)
vl.pop()
vl.pop(0)

$ ./main_02_verboselist.py 
Added [4] to the list.
Extended the list with [2] items.
Removed [2] from the list.
Popped [6] from the list.
Popped [1] from the list.
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-abc`
-   File: `task_02_verboselist.py`

**💡 Solution — `task_02_verboselist.py`**

```python
#!/usr/bin/bash/python3
"""Module that defines functions and classes."""


class VerboseList(list):

    def append(self, item):
        """Function description.

        Args:
            item: Description of item.

        Returns:
            Return value description.
        """
        super().append(item)
        print("Added [{}] to the list".format(item))

    def remove(self, item):
        """Function description.

        Args:
            item: Description of item.

        Returns:
            Return value description.
        """
        super().remove(item)
        print("Removed [{}] from the list".format(item))

    def extend(self, item):
        """Function description.

        Args:
            item: Description of item.

        Returns:
            Return value description.
        """
        items = len(item)
        super().extend(item)
        print("Extended [{}] from the list".format(items))

    def pop(self, index=None):
        """Function description.

        Args:
            index: Description of index.

        Returns:
            Return value description.
        """
        if index is None:
           index = -1
        print("Pop [{}] from the list".format(self[index]))
        pop_item = super().pop(index)
        return pop_item
```
### 3. CountedIterator - Keeping Track of Iteration

### Background:

Subclassing allows a new class to inherit properties and methods from an existing class. In Python, many built-in classes can be extended to customize or enhance their behavior. The `iter` function, which returns an iterator object, provides the `__next__` method to fetch the next item in the sequence. This exercise focuses on extending the functionality of this iterator object.

### Objective:

Create a class named `CountedIterator` that extends the built-in iterator obtained from the `iter` function. The `CountedIterator` should keep track of the number of items that have been iterated over. Specifically, you will need to override the `__next__` method to increment a counter each time an item is fetched.

### Instructions:

1. **Setting up the CountedIterator Class**:
   - Define a class `CountedIterator`.
   - In the constructor (`__init__`), initialize two attributes: the iterator object (using the `iter` function) and a counter to track the number of items iterated.
   - Provide a method `get_count` to return the current value of the counter.

2. **Overriding the __next__ Method**:
   - Within the `CountedIterator` class, override the `__next__` method.
   - In this method, increment the counter each time the `__next__` method is called.
   - Fetch the next item from the original iterator and return it. If there are no items left to iterate, the method should raise the `StopIteration` exception.

3. **Testing**:
   - Instantiate a `CountedIterator` object using a list or another iterable.
   - Iterate over items using a loop or manual calls to the `__next__` method.
   - Use the `get_count` method to retrieve and print the number of items that have been fetched.


**Hints**:

- Remember that the `__next__` method should raise a `StopIteration` exception when there are no more items to iterate, so ensure this behavior is retained in your overridden method.
- You can initialize the iterator object in the `CountedIterator` constructor using: `self.iterator = iter(some_iterable)`.

```
$ cat main_03_countediterator.py 
#!/usr/bin/env python3
from task_03_countediterator import CountedIterator

data = [1, 2, 3, 4]
counted_iter = CountedIterator(data)

try:
    while True:
        item = next(counted_iter)
        print(f"Got {item}, total {counted_iter.get_count()} items iterated.")
except StopIteration:
    print("No more items.")
		
$ ./main_03_countediterator.py 
Got 1, total 1 items iterated.
Got 2, total 2 items iterated.
Got 3, total 3 items iterated.
Got 4, total 4 items iterated.
No more items.
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-abc`
-   File: `task_03_countediterator.py`

**💡 Solution — `task_03_countediterator.py`**

```python
#!/usr/bin/bash/python3
"""Module that defines functions and classes."""


class CountedIterator:
    def __init__(self, iterable):
        """Function description.

        Args:
            iterable: Description of iterable.

        Returns:
            Return value description.
        """
        self._iterator = iter(iterable)
        self._count = 0

    def __iter__(self):
        """Function description.

        Returns:
            Return value description.
        """
        return self

    def __next__(self):
        """Function description.

        Returns:
            Return value description.
        """
        item = next(self._iterator)
        self._count += 1
        return item

    def get_count(self):
        """Function description.

        Returns:
            Return value description.
        """
        return self._count
```
### 4. The Enigmatic FlyingFish - Exploring Multiple Inheritance

### Background:

In some object-oriented languages, a class can inherit attributes and behaviors from more than one parent class. This is known as multiple inheritance. Python is one of the languages that supports multiple inheritance, which can be a powerful tool, but it also comes with complexities, particularly regarding method resolution order (MRO).

### Objective:

Construct a `FlyingFish` class that inherits from both a `Fish` class and a `Bird` class. Within `FlyingFish`, override methods from both parents. The goal is to comprehend multiple inheritance and how Python determines method resolution order.

### Instructions:

1. **Parent Classes Setup**:
   - Create a `Fish` class with methods `swim` (which prints "The fish is swimming") and `habitat` (which prints "The fish lives in water").
   - Create a `Bird` class with methods `fly` (which prints "The bird is flying") and `habitat` (which prints "The bird lives in the sky").

2. **Implementing FlyingFish**:
   - Construct a `FlyingFish` class that inherits from both `Fish` and `Bird`.
   - Override the `fly` method to print "The flying fish is soaring!".
   - Override the `swim` method to print "The flying fish is swimming!".
   - Override the `habitat` method to print "The flying fish lives both in water and the sky!".

3. **Testing and MRO Exploration**:
   - Instantiate an object of the `FlyingFish` class.
   - Call the `fly`, `swim`, and `habitat` methods and observe the outputs.
   - Use the `mro()` method or the `.__mro__` attribute on the `FlyingFish` class to investigate the method resolution order. For instance, `print(FlyingFish.mro())`.

**Hints**:

- Consider the order in which you list the parent classes when defining `FlyingFish`. It affects the method resolution order.
- While multiple inheritance can be a powerful tool, it should be used judiciously, as it can make the code more complex and harder to read.

```
$ cat main_04_flyingfish.py 
#!/usr/bin/env python3
from task_04_flyingfish import Fish, FlyingFish

flying_fish = FlyingFish()
flying_fish.swim()
flying_fish.fly()
flying_fish.habitat()

$ ./main_04_flyingfish.py 
The flying fish is swimming!
The flying fish is soaring!
The flying fish lives both in water and the sky!
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-abc`
-   File: `task_04_flyingfish.py`

**💡 Solution — `task_04_flyingfish.py`**

```python
#!/usr/bin/python3
"""
Module for FlyingFish class demonstrating multiple inheritance with ABCs.

This module defines abstract base classes for Fish and Flying behavior,
and implements a FlyingFish class that inherits from both.
"""

from abc import ABC, abstractmethod


class Fish(ABC):
    """
    Abstract base class representing a Fish.

    This class defines the interface for fish-like behavior,
    requiring subclasses to implement swimming and habitat methods.
    """

    @abstractmethod
    def swim(self):
        """
        Abstract method for swimming behavior.

        Must be implemented by subclasses to define how the fish swims.
        """
        pass

    @abstractmethod
    def habitat(self):
        """
        Abstract method for habitat description.

        Must be implemented by subclasses to describe where the fish lives.
        """
        pass


class Bird(ABC):
    """
    Abstract base class representing a Bird.

    This class defines the interface for bird-like behavior,
    requiring subclasses to implement flying and habitat methods.
    """

    @abstractmethod
    def fly(self):
        """
        Abstract method for flying behavior.

        Must be implemented by subclasses to define how the bird flies.
        """
        pass

    @abstractmethod
    def habitat(self):
        """
        Abstract method for habitat description.

        Must be implemented by subclasses to describe where the bird lives.
        """
        pass


class FlyingFish(Fish, Bird):
    """
    Class representing a Flying Fish.

    This class demonstrates multiple inheritance by implementing both
    Fish and Bird abstract base classes, providing unique implementations
    for swimming, flying, and habitat methods.
    """

    def swim(self):
        """
        Implement swimming behavior for FlyingFish.

        Prints a message indicating the flying fish is swimming.
        """
        print("The flying fish is swimming!")

    def fly(self):
        """
        Implement flying behavior for FlyingFish.

        Prints a message indicating the flying fish is soaring.
        """
        print("The flying fish is soaring!")

    def habitat(self):
        """
        Implement habitat description for FlyingFish.

        Prints a message describing the flying fish's habitat,
        resolving the method name conflict from multiple inheritance.
        """
        print("The flying fish lives both in water and the sky!")
```
### 5. The Mystical Dragon - Mastering Mixins

### Background:

Mixins are a way to add functionality to classes in a modular fashion. They're not meant to stand alone but are meant to be combined with other classes to add behaviors. By using mixins, you can compose behaviors in classes without the need for deep or rigid inheritance hierarchies.

### Objective:

Design two mixin classes, `SwimMixin` and `FlyMixin`, each equipped with methods `swim` and `fly` respectively. Next, construct a class `Dragon` that inherits from both these mixins. Your aim is to show that a `Dragon` instance can both swim and fly.

### Instructions:

1. **Creating Mixins**:
   - Design a mixin called `SwimMixin` with a method `swim` that prints "The creature swims!".
   - Design another mixin called `FlyMixin` with a method `fly` that prints "The creature flies!".

2. **Implementing Dragon**:
   - Construct a class named `Dragon` that inherits from both `SwimMixin` and `FlyMixin`.
   - Within the `Dragon` class, you can add additional methods or attributes if desired, such as `roar`, which could print "The dragon roars!".

3. **Testing the Dragon's Abilities**:
   - Instantiate an object of the `Dragon` class named `draco`.
   - Demonstrate `draco`'s abilities by calling the `swim`, `fly`, and (if implemented) `roar` methods.

**Hints**:

- While designing mixins, remember that they should be focused, providing a single piece of functionality. They shouldn't be overly broad or try to manage too much behavior.
- Mixins allow for code reusability and can be combined in various ways to give objects different capabilities without setting up complex inheritance hierarchies.

```
$ cat main_05_dragon.py 
#!/usr/bin/env python3
from task_05_dragon import Dragon

dragon = Dragon()
dragon.swim()  # Outputs: The creature swims!
dragon.fly()   # Outputs: The creature flies!
dragon.roar()  # Outputs: The dragon roars!

$ ./main_05_dragon.py 
The creature swims!
The creature flies!
The dragon roars!
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `python-abc`
-   File: `task_05_dragon.py`

**💡 Solution — `task_05_dragon.py`**

```python
#!/usr/bin/python3
"""Module for Dragon class demonstrating multiple inheritance."""


class SwimMixin:
    """Mixin class providing swimming capability."""

    def swim(self):
        """Perform swimming action."""
        print("The creature swims!")


class FlyMixin:
    """Mixin class providing flying capability."""

    def fly(self):
        """Perform flying action."""
        print("The creature flies!")


class Dragon(SwimMixin, FlyMixin):
    """Dragon class with swimming and flying capabilities."""

    def roar(self):
        """Perform roaring action."""
        print("The dragon roars!")
```

<!-- solution -->
