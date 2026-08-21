# Fix my code

> Holberton · projet #2217 · **Foundations v2.1 - Part 3**  
> https://intranet.hbtn.io/projects/2217

## Background Context

`Fix my code` is a new type of project, where we'll jump into an existing code base and fix it!

Sometimes you will know the language, sometimes not.

Please download the repository [Fix\_My\_Code\_Challenge](https://github.com/hs-hq/0x00-Fix_My_Code_Challenge) and use it as initial files for all solutions.

You should not recode everything, just fix it!

## Requirements

### General

- Allowed editors: `vi`, `vim`, `emacs`
- All your files will be compiled on Ubuntu 20.04 LTS
- All your files should end with a new line
- A `README.md` file, at the root of the folder of the project is mandatory


---

## Tasks

### 0. FizzBuzz

Please take a look at my implementation of FizzBuzz in Python: [source code](https://github.com/hs-hq/0x00-Fix_My_Code_Challenge/blob/main/0-fizzbuzz.py)

Something is going wrong....

```
$ ./0-fizzbuzz.py 50
1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 Fizz 16 17 Fizz 19 Buzz Fizz 22 23 Fizz Buzz 26 Fizz 28 29 Fizz 31 32 Fizz 34 Buzz Fizz 37 38 Fizz Buzz 41 Fizz 43 44 Fizz 46 47 Fizz 49 Buzz
$
```

`15` should print `FizzBuzz` not `Fizz`

**Repo:**

-   GitHub repository: `holbertonschool-Fix_My_Code_Challenge`
-   Directory: `challenge`
-   File: `0-fizzbuzz.py`

**💡 Solution — `0-fizzbuzz.py`**

```python
#!/usr/bin/python3
""" FizzBuzz
"""
import sys


def fizzbuzz(n):
    """
    FizzBuzz function prints numbers from 1 to n separated by a space.

    - For multiples of three print "Fizz" instead of the number and for
      multiples of five print "Buzz".
    - For numbers which are multiples of both three and five print "FizzBuzz".
    """
    if n < 1:
        return

    tmp_result = []
    for i in range(1, n + 1):
        if (i % 3) == 0 and (i % 5) == 0:
            tmp_result.append("FizzBuzz")
        elif (i % 3) == 0:
            tmp_result.append("Fizz")
        elif (i % 5) == 0:
            tmp_result.append("Buzz")
        else:
            tmp_result.append(str(i))
    print(" ".join(tmp_result))


if __name__ == '__main__':
    if len(sys.argv) <= 1:
        print("Missing number")
        print("Usage: ./0-fizzbuzz.py <number>")
        print("Example: ./0-fizzbuzz.py 89")
        sys.exit(1)

    number = int(sys.argv[1])
    fizzbuzz(number)
    
```
### 1. Print square

Please take a look at my implementation of printing a square in Javascript: [source code](https://github.com/hs-hq/0x00-Fix_My_Code_Challenge/blob/main/1-print_square.js)

Something is going wrong....

```
$ ./1-print_square.js 4
####
####
####
####
$ ./1-print_square.js 10
################
################
################
################
################
################
################
################
################
################
################
################
################
################
################
################
$
```

`./1-print_square.js 10` should print a square of size 10...

**Repo:**

-   GitHub repository: `holbertonschool-Fix_My_Code_Challenge`
-   Directory: `challenge`
-   File: `1-print_square.js`

**💡 Solution — `1-print_square.js`**

```javascript
#!/usr/bin/node
/*
    Print a square with the character #
    
    The size of the square must be the first argument 
    of the program.
*/


if (process.argv.length <= 2) {
    process.stderr.write("Missing argument\n");
    process.stderr.write("Usage: ./1-print_square.js <size>\n");
    process.stderr.write("Example: ./1-print_square.js 8\n");
    process.exit(1)
}

const size = parseInt(process.argv[2], 10)

for (let i = 0 ; i < size ; i ++) {
    for (let j = 0 ; j < size ; j ++) {
        process.stdout.write("#");
    }
    process.stdout.write("\n");
}
```
### 2. Sort

Please find here my implementation of sorting arguments in Ruby: [source code](https://github.com/hs-hq/0x00-Fix_My_Code_Challenge/blob/main/2-sort.rb)

Something is going wrong....

```
$ ruby 2-sort.rb 12 41 2 C 9 -9 31 fun -1 32
31
32
12
41
2
9
-9
-1
$
```

**Repo:**

-   GitHub repository: `holbertonschool-Fix_My_Code_Challenge`
-   Directory: `challenge`
-   File: `2-sort.rb`

**💡 Solution — `2-sort.rb`**

```
###
#
#  Sort integer arguments (ascending) 
#
###

result = []
ARGV.each do |arg|
    # skip if not integer
    next if arg !~ /^-?[0-9]+$/

    # convert to integer
    i_arg = arg.to_i
    
    # insert result at the right position
    is_inserted = false
    i = 0
    l = result.size
    while !is_inserted && i < l do
        if result[i] < i_arg
            i += 1
        else
            result.insert(i, i_arg)
            is_inserted = true
            break
        end
    end
    result << i_arg if !is_inserted
end

puts result
```
### 3. User password

Please find here my implementation of a User class in Python: [source code](https://github.com/hs-hq/0x00-Fix_My_Code_Challenge/blob/main/3-user.py)

Something is going wrong....

```
$ ./3-user.py 
Test User
is_valid_password should return True if it's the right password
$
```

My tests should not print any error...

**Repo:**

-   GitHub repository: `holbertonschool-Fix_My_Code_Challenge`
-   Directory: `challenge`
-   File: `3-user.py`

**💡 Solution — `3-user.py`**

```python
#!/usr/bin/python3
"""
 User Model
"""
import hashlib
import uuid


class User():
    """
    User class:
    - id: public string unique (uuid)
    - password: private string hash in MD5
    """

    __password = None

    def __init__(self):
        """
        Initialize a new user:
        - assigned an unique `id`
        """
        self.id = str(uuid.uuid4())

    @property
    def password(self):
        """
        Password getter
        """
        return self.__password

    @password.setter
    def password(self, pwd):
        """
        Password setter:
        - `None` if `pwd` is `None`
        - `None` if `pwd` is not a string
        - Hash `pwd` in MD5 before assign to `__password`
        """
        if pwd is None or type(pwd) is not str:
            self.__password = None
        else:
            self.__password = hashlib.md5(pwd.encode()).hexdigest().lower()

    def is_valid_password(self, pwd):
        """
        Valid password:
        - `False` if `pwd` is `None`
        - `False` if `pwd` is not a string
        - `False` if `__password` is `None`
        - Compare `__password` and the MD5 value of `pwd`
        """
        if pwd is None or type(pwd) is not str:
            return False
        if self.__password is None:
            return False
        return hashlib.md5(pwd.encode()).hexdigest().lower() == self.__password


if __name__ == '__main__':
    print("Test User")

    user_1 = User()
    if user_1.id is None:
        print("New User should have an id")

    user_2 = User()
    if user_1.id == user_2.id:
        print("User.id should be unique")

    u_pwd = "myPassword"
    user_1.password = u_pwd
    if user_1.password == u_pwd:
        print("User.password should be hashed")

    if user_2.password is not None:
        print("User.password should be None by default")

    user_2.password = None
    if user_2.password is not None:
        print("User.password should be None if setter to None")

    user_2.password = 89
    if user_2.password is not None:
        print("User.password should be None if setter to an integer")

    if not user_1.is_valid_password(u_pwd):
        print("is_valid_password should return True if it's the right \
password")

    if user_1.is_valid_password("Fakepwd"):
        print("is_valid_password should return False if it's not the right \
password")

    if user_1.is_valid_password(None):
        print("is_valid_password should return False if compare with None")

    if user_1.is_valid_password(89):
        print("is_valid_password should return False if compare with integer")

    if user_2.is_valid_password("No pwd"):
        print("is_valid_password should return False if no password set \
before")
```
### 4. Double linked list

Please find here my implementation of a Double linked list in C: [source code](https://github.com/hs-hq/0x00-Fix_My_Code_Challenge/tree/main/4-delete_dnodeint)

Something is going wrong....

```
$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 main.c free_dlistint.c print_dlistint.c add_dnodeint_end.c delete_dnodeint_at_index.c -o delete_dnodeint
$ ./delete_dnodeint 
0
1
2
3
4
98
402
1024
-----------------
0
1
2
3
4
0
402
1024
-----------------
1
2
3
4
0
402
1024
-----------------
2
3
4
0
402
1024
-----------------
3
4
0
402
1024
-----------------
4
0
402
1024
-----------------
0
402
1024
-----------------
402
1024
-----------------
-----------------
-----------------
-----------------
-----------------
-----------------
-----------------
-----------------
-----------------
-----------------
$
```

It doesn't look right...

**Repo:**

-   GitHub repository: `holbertonschool-Fix_My_Code_Challenge`
-   Directory: `challenge`
-   File: `4-delete_dnodeint/`

**⚠️ Solution `4-delete_dnodeint/`** — lecture impossible.

<!-- solution -->
