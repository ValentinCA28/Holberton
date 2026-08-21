# JavaScript - Warm up

> Holberton · projet #2132 · **Foundations v2.1 - Part 2**  
> https://intranet.hbtn.io/projects/2132

## Background Context

JavaScript is used for many things. Here, you will use JavaScript for 2 reasons:

- Scripting (same as we did with Python)
- Web front-end

For the moment, and for learning all basic concepts of this language, we will do some scripting.
After, we will make our AirBnB project dynamic by using Javascript and JQuery.

![JS](assets/Javascript-535.png.jpeg)

## Resources

**Read or watch**:

- [Writing JavaScript Code](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Adding_interactivity) 
- [Variables](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables) 
- [Data Types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures) 
- [Operators](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Adding_interactivity) 
- [Operator Precedence](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence) 
- [Controlling Program Flow](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling) 
- [Functions](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Functions) 
- [Objects and Arrays](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects) 
- [Intrinsic Objects](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects) 
- [Module patterns](http://darrenderidder.github.io/talks/ModulePatterns/#/) 
- [var, let and const](https://www.youtube.com/watch?v=sjyJBL5fkp8) 
- [JavaScript Tutorial](https://www.youtube.com/watch?v=vZBCTc9zHtI) 
- [Modern JS](https://github.com/mbeaudru/modern-js-cheatsheet) 

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- Why JavaScript programming is amazing
- How to run a JavaScript script
- How to create variables and constants
- What are differences between `var`, `const` and `let`
- What are all the data types available in JavaScript
- How to use the `if`, `if ... else` statements
- How to use comments
- How to affect values to variables
- How to use `while` and `for` loops
- How to use `break` and `continue` statements
- What is a function and how do you use functions
- What does a function that does not use any `return` statement return
- Scope of variables
- What are the arithmetic operators and how to use them
- How to manipulate dictionary
- How to import a file

## Requirements

### General

- Allowed editors: `vi`, `vim`, `emacs`
- All your files will be interpreted on Ubuntu 20.04 LTS using `node` (version 14.x)
- All your files should end with a new line
- The first line of all your files should be exactly `#!/usr/bin/node`
- A `README.md` file, at the root of the folder of the project, is mandatory
- Your code should be `semistandard` compliant (version 16.x.x). [Rules of Standard](https://standardjs.com/rules.html) + [semicolons on top](https://github.com/standard/semistandard). Also as reference: [AirBnB style](https://github.com/airbnb/javascript)
- All your files must be executable
- The length of your files will be tested using `wc`

## More Info

### Install Node 14

```
$ curl -sL https://deb.nodesource.com/setup_14.x | sudo -E bash -
$ sudo apt-get install -y nodejs
```

### Install semi-standard

[Documentation](https://github.com/standard/semistandard)

```
$ sudo npm install semistandard --global
```


---

## Tasks

### 0. First constant, first print

Write a script that prints "JavaScript is amazing":

- You must create a constant variable called `myVar` with the value "JavaScript is amazing"
- You must use `console.log(...)` to print all output
- You are not allowed to use `var`

```
guillaume@ubuntu:~/$ ./0-javascript_is_amazing.js 
JavaScript is amazing
guillaume@ubuntu:~/$ 
guillaume@ubuntu:~/$ semistandard ./0-javascript_is_amazing.js 
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-warm_up`
-   File: `0-javascript_is_amazing.js`

**💡 Solution — `0-javascript_is_amazing.js`**

```javascript
#!/usr/bin/node
const myVar = 'JavaScript is amazing';
console.log(myVar);
```
### 1. 3 languages

Write a script that prints 3 lines:

- The first line: "C is fun"
- The second line: "Python is cool"
- The third line: "JavaScript is amazing"
- You must use `console.log(...)` to print all output
- You are not allowed to use `var`

```
guillaume@ubuntu:~/$ ./1-multi_languages.js 
C is fun
Python is cool
JavaScript is amazing
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-warm_up`
-   File: `1-multi_languages.js`

**💡 Solution — `1-multi_languages.js`**

```javascript
#!/usr/bin/node
console.log('C is fun');
console.log('Python is cool');
console.log('JavaScript is amazing');
```
### 2. Arguments

Write a script that prints a message depending of the number of arguments passed:

- If no arguments are passed to the script, print "No argument"
- If only one argument is passed to the script, print "Argument found"
- Otherwise, print "Arguments found"
- You must use `console.log(...)` to print all output
- You are not allowed to use `var`

Reference: [process.argv](https://nodejs.org/api/process.html#process_process_argv)

```
guillaume@ubuntu:~/$ ./2-arguments.js 
No argument
guillaume@ubuntu:~/$ ./2-arguments.js Best
Argument found
guillaume@ubuntu:~/$ ./2-arguments.js Best School
Arguments found
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-warm_up`
-   File: `2-arguments.js`

**💡 Solution — `2-arguments.js`**

```javascript
#!/usr/bin/node

const argc = process.argv.length - 2;

if (argc === 0) {
  console.log('No argument');
} else if (argc === 1) {
  console.log('Argument found');
} else {
  console.log('Arguments found');
}
```
### 3. Value of my argument

Write a script that prints the first argument passed to it:

- If no arguments are passed to the script, print "No argument"
- You must use `console.log(...)` to print all output
- You are not allowed to use `var`
- You are not allowed to use `length`

```
guillaume@ubuntu:~/$ ./3-value_argument.js 
No argument
guillaume@ubuntu:~/$ ./3-value_argument.js School
School
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-warm_up`
-   File: `3-value_argument.js`

**💡 Solution — `3-value_argument.js`**

```javascript
#!/usr/bin/node

const arg = process.argv[2];

if (arg === undefined) {
  console.log('No argument');
} else {
  console.log(arg);
}
```
### 4. Create a sentence

Write a script that prints two arguments passed to it, in the following format: "<first argument> is <second argument>"

- You must use `console.log(...)` to print all output
- You are not allowed to use `var`

```
guillaume@ubuntu:~/$ ./4-concat.js c cool
c is cool
guillaume@ubuntu:~/$ ./4-concat.js c 
c is undefined
guillaume@ubuntu:~/$ ./4-concat.js
undefined is undefined
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-warm_up`
-   File: `4-concat.js`

**💡 Solution — `4-concat.js`**

```javascript
#!/usr/bin/node

console.log(process.argv[2] + ' is ' + process.argv[3]);
```
### 5. An Integer

Write a script that prints `My number: <first argument converted in integer>` if the first argument can be converted to an integer:

- If the argument can't be converted to an integer, print "Not a number"
- You must use `console.log(...)` to print all output
- You are not allowed to use `var`
- You are not allowed to use `try/catch`

```
guillaume@ubuntu:~/$ ./5-to_integer.js 
Not a number
guillaume@ubuntu:~/$ ./5-to_integer.js 89
My number: 89
guillaume@ubuntu:~/$ ./5-to_integer.js "89"
My number: 89
guillaume@ubuntu:~/$ ./5-to_integer.js 89.89
My number: 89
guillaume@ubuntu:~/$ ./5-to_integer.js School
Not a number
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-warm_up`
-   File: `5-to_integer.js`

**💡 Solution — `5-to_integer.js`**

```javascript
#!/usr/bin/node

const num = parseInt(process.argv[2]);

if (isNaN(num)) {
  console.log('Not a number');
} else {
  console.log('My number: ' + num);
}
```
### 6. Loop to languages

Write a script that prints 3 lines: (like `1-multi_languages.js`) but by using an array of string and a loop

- The first line: "C is fun"
- The second line: "Python is cool"
- The third line: "JavaScript is amazing"
- You must use `console.log(...)` to print all output
- You are not allowed to use `var`
- You are not allowed to use any `if/else` statement
- You can use only one `console.log`
- You must use a loop (`while`, `for`, etc.)

```
guillaume@ubuntu:~/$ ./6-multi_languages_loop.js 
C is fun
Python is cool
JavaScript is amazing
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-warm_up`
-   File: `6-multi_languages_loop.js`

**💡 Solution — `6-multi_languages_loop.js`**

```javascript
#!/usr/bin/node

const langs = ['C is fun', 'Python is cool', 'JavaScript is amazing'];

for (let i = 0; i < langs.length; i++) {
  console.log(langs[i]);
}
```
### 7. I love C

Write a script that prints `x` times "C is fun"

- Where `x` is the first argument of the script
- If the first argument can't be converted to an integer, print "Missing number of occurrences"
- You must use `console.log(...)` to print all output
- You are not allowed to use `var`
- You can use only two `console.log`
- You must use a loop (`while`, `for`, etc.)

```
guillaume@ubuntu:~/$ ./7-multi_c.js 2
C is fun
C is fun
guillaume@ubuntu:~/$ ./7-multi_c.js 5
C is fun
C is fun
C is fun
C is fun
C is fun
guillaume@ubuntu:~/$ ./7-multi_c.js 
Missing number of occurrences
guillaume@ubuntu:~/$ ./7-multi_c.js -3
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-warm_up`
-   File: `7-multi_c.js`

**💡 Solution — `7-multi_c.js`**

```javascript
#!/usr/bin/node

const x = parseInt(process.argv[2]);

if (isNaN(x)) {
  console.log('Missing number of occurrences');
} else {
  for (let i = 0; i < x; i++) {
    console.log('C is fun');
  }
}
```
### 8. Square

Write a script that prints a square

- The first argument is the size of the square
- If the first argument can't be converted to an integer, print "Missing size"
- You must use the character `X` to print the square
- You must use `console.log(...)` to print all output
- You are not allowed to use `var`
- You must use a loop (`while`, `for`, etc.)

```
guillaume@ubuntu:~/$ ./8-square.js
Missing size
guillaume@ubuntu:~/$ ./8-square.js School
Missing size
guillaume@ubuntu:~/$ ./8-square.js 2
XX
XX
guillaume@ubuntu:~/$ ./8-square.js 6
XXXXXX
XXXXXX
XXXXXX
XXXXXX
XXXXXX
XXXXXX
guillaume@ubuntu:~/$ ./8-square.js -3
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-warm_up`
-   File: `8-square.js`

**💡 Solution — `8-square.js`**

```javascript
#!/usr/bin/node

const size = parseInt(process.argv[2]);

if (isNaN(size)) {
  console.log('Missing size');
} else {
  for (let i = 0; i < size; i++) {
    console.log('X'.repeat(size));
  }
}
```
### 9. Add

Write a script that prints the addition of 2 integers

- The first argument is the first integer
- The second argument is the second integer
- You have to define a function with this prototype: `function add(a, b)`
- You must use `console.log(...)` to print all output
- You are not allowed to use `var`


```
guillaume@ubuntu:~/$ ./9-add.js 
NaN
guillaume@ubuntu:~/$ ./9-add.js 1
NaN
guillaume@ubuntu:~/$ ./9-add.js 1 7
8
guillaume@ubuntu:~/$ ./9-add.js 13 89
102
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-warm_up`
-   File: `9-add.js`

**💡 Solution — `9-add.js`**

```javascript
#!/usr/bin/node

function add (a, b) {
  return a + b;
}

console.log(add(parseInt(process.argv[2]), parseInt(process.argv[3])));
```
### 10. Factorial

Write a script that computes and prints a factorial

- The first argument is integer (argument can be cast as integer) used for computing the factorial
- Factorial of `NaN` is `1`
- You must do it recursively
- You must use a function
- You must use `console.log(...)` to print all output
- You are not allowed to use `var`

```
guillaume@ubuntu:~/$ ./10-factorial.js 
1
guillaume@ubuntu:~/$ ./10-factorial.js 3
6
guillaume@ubuntu:~/$ ./10-factorial.js 89
1.6507955160908452e+136
guillaume@ubuntu:~/$ ./10-factorial.js 333
Infinity
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-warm_up`
-   File: `10-factorial.js`

**💡 Solution — `10-factorial.js`**

```javascript
#!/usr/bin/node

function factorial (n) {
  if (isNaN(n) || n <= 1) {
    return 1;
  }
  return n * factorial(n - 1);
}

console.log(factorial(parseInt(process.argv[2])));
```
### 11. Second biggest!

Write a script that searches the second biggest integer in the list of arguments.

- You can assume all arguments can be converted to integer
- If no argument passed, print `0`
- If the number of arguments is 1, print `0`
- You must use `console.log(...)` to print all output
- You are not allowed to use `var`

```
guillaume@ubuntu:~/$ ./11-second_biggest.js 
0
guillaume@ubuntu:~/$ ./11-second_biggest.js 1
0
guillaume@ubuntu:~/$ ./11-second_biggest.js 4 2 5 3 0 -3
4
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-warm_up`
-   File: `11-second_biggest.js`

**💡 Solution — `11-second_biggest.js`**

```javascript
#!/usr/bin/node

const args = process.argv.slice(2).map(Number);

if (args.length <= 1) {
  console.log(0);
} else {
  args.sort((a, b) => b - a);
  console.log(args[1]);
}
```
### 12. Object

Update this script to replace the value `12` with `89`:

- You are not allowed to use `var`

```
guillaume@ubuntu:~/$ cat 12-object.js
#!/usr/bin/node
const myObject = {
  type: 'object',
  value: 12
};
console.log(myObject);
/*
YOUR CODE HERE
*/
console.log(myObject);

guillaume@ubuntu:~/$ ./12-object.js
{ type: 'object', value: 12 }
{ type: 'object', value: 89 }
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-warm_up`
-   File: `12-object.js`

**⚠️ Solution `12-object.js` introuvable** _(repo `holbertonschool-higher_level_programming`, file-absent — l'exercice a peut-être changé)._
### 13. Add file

Write a function that returns the addition of 2 integers.

- The function must be visible from outside
- The name of the function must be `add`
- You are not allowed to use `var`

[Tip](http://51elliot.blogspot.com/2012/01/simple-intro-to-nodejs-module-scope.html) 

```
guillaume@ubuntu:~/$ cat 13-main.js
#!/usr/bin/node
const add = require('./13-add').add;
console.log(add(3, 5));
guillaume@ubuntu:~/$ ./13-main.js
8
guillaume@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-warm_up`
-   File: `13-add.js`

**⚠️ Solution `13-add.js` introuvable** _(repo `holbertonschool-higher_level_programming`, file-absent — l'exercice a peut-être changé)._

<!-- solution -->
