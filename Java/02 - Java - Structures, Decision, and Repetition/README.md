# Java - Structures, Decision, and Repetition

> Holberton · projet #3245 · **Java**  
> https://intranet.hbtn.io/projects/3245

## Resources

**Read and watch the texts and videos below. These are essential for completing the Quiz and Tasks of this project:**

- [Loops in Java](https://intranet.hbtn.io/rltoken/r-ZTU7aq4nKtLCc4vmYM9Q)
- [Invoke static methods (Read the "Static Methods in Java" topic)](https://intranet.hbtn.io/rltoken/GU5B5QZ1O6SOYlhhtpB-_g)
- [How to create repetition structures (FOR, WHILE, DO WHILE)](https://intranet.hbtn.io/rltoken/NQ98A-jJSCjIdKX9uxJvRg)

**Additional material to deepen your understanding of this project:**

- [Java: Logical Operators](https://intranet.hbtn.io/rltoken/3hEW2wtOHlz-sygqxs0nfg)
- [Java If ... Else](https://intranet.hbtn.io/rltoken/FmyxJnUInbKb_ZurDn1wFQ)
- [Java For Loop](https://intranet.hbtn.io/rltoken/8qeJI9AC3D1M2ByX1Zzk9g)
- [Java Switch](https://intranet.hbtn.io/rltoken/CP_almgKj4E3UezDqmjGcQ)
- [Java While Loop](https://intranet.hbtn.io/rltoken/IbnA9unyLuzFduvInulShw) 
- [Java Break and Continue](https://intranet.hbtn.io/rltoken/5f1YARHrxUBOsUl91weq8g)

**Official sites about the topic of this project:**

- [The Java™ Tutorials - The if-then and if-then-else Statements](https://intranet.hbtn.io/rltoken/6JHIisKKOTZ2A_elRiDZSA)
- [The Java™ Tutorials - The for Statement ](https://intranet.hbtn.io/rltoken/T8-mfgWOZJakwx-6iK2oBQ)
- [The Java™ Tutorials - The while and do-while Statements](https://intranet.hbtn.io/rltoken/aCf2ChPa6C5ec55HnIiykw)

---

## Learning Objectives

By the end of this course, you are expected to be able to [explain to anyone](https://intranet.hbtn.io/rltoken/jVfgl6EjKhfRq-gLoVxrKA), **without the help of Google**:  


### General

- How to use arithmetic, relational, logical operators, and the order of precedence
- How to use decision statements `if`, `else if`, `else` and `switch case`
- How to use repetition structures `while`, `do while` and `for`
- How to use control flow statements `break` and `continue`
- How to declare methods inside a class
- How to call public methods from another class

---
## Requirements

### Java Tasks 

- Allowed editors: `Visual Studio Code`, `Eclipse`, `IntelliJ IDEA`, `NetBeans`
- Programs should not contain `package`, typically included by IDEs.
- Only the source code file with the `.java` extension should be uploaded.
- All files must be compiled on Ubuntu 20.04 LTS using `javac`
- A `README.md` file, in the root of the project folder, is mandatory

---


---

## Tasks

### 0. Numbers 0 to 99

- Write a Java code that prints the numbers from 0 to 99:
  - The class must be called `Numbers0to99`  
  - The numbers should be separated by `,` followed by a space  
  - The numbers must be printed in ascending order 
  - The last number should be followed by a new line
  - You cannot use `System.out.print` more than twice
  - You can use only one repetition statement in your code.
<br>

```
    rizzo@ubuntu:0x01/numbers$
    rizzo@ubuntu:0x01/numbers$ ls
    Numbers0to99.java
    rizzo@ubuntu:0x01/numbers$ javac Numbers0to99.java
    rizzo@ubuntu:0x01/numbers$ java Numbers0to99
    rizzo@ubuntu:0x01/numbers$
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64,65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99

```
<br>

**Repo:**

-   GitHub repository: `holbertonschool-java`
-   Directory: `0x01/numbers`
-   File: `Numbers0to99.java`

### 1. Even numbers from 0 to 99

- Write a Java code that prints the even numbers from 0 to 99.
  - The class must be called `EvenNumbers`
  - The numbers should be separated by a comma followed by a space
  - The numbers must be printed in ascending order
  - The last number should be followed by a new line
  - You cannot use `System.out.print` more than twice
  - You can only use one repetition statement in your code.

```
    rizzo@ubuntu:0x01/even$
    rizzo@ubuntu:0x01/even$ ls
    EvenNumbers.java
    rizzo@ubuntu:0x01/even$ javac EvenNumbers.java
    rizzo@ubuntu:0x01/even$ java EvenNumbers
    0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 80, 82, 84, 86, 88, 90, 92, 94, 96, 98

    rizzo@ubuntu:0x01/even$
```

<br>

**Repo:**

-   GitHub repository: `holbertonschool-java`
-   Directory: `0x01/even`
-   File: `EvenNumbers.java`

### 2. Uppercase Letter

- Write a method that checks if the character is uppercase.

  - The class must be called `Character`  
  - Prototype: `public static boolean IsUpper(char c)`  
  - Returns `true` if `c` is uppercase, otherwise returns `false`  
  - You are not allowed to use `Character.isLowerCase`  
<br>

```
  rizzo@ubuntu:0x01/uppercase$ cat Program.java
    public class Program {
        public static void main(String[] args) {

            boolean characterInUppercase1 = Character.IsUpper('a');
            boolean characterInUppercase2 = Character.IsUpper('B');
            boolean characterInUppercase3 = Character.IsUpper('d');
            boolean characterInUppercase4 = Character.IsUpper('f');
            boolean characterInUppercase5 = Character.IsUpper('G');

            System.out.printf("%b\n", characterInUppercase1);
            System.out.printf("%b\n", characterInUppercase2);
            System.out.printf("%b\n", characterInUppercase3);
            System.out.printf("%b\n", characterInUppercase4);
            System.out.printf("%b\n", characterInUppercase5);
        }
    }
    rizzo@ubuntu:0x01/uppercase$
    rizzo@ubuntu:0x01/uppercase$ ls
    Program.java  Character.java
    rizzo@ubuntu:0x01/uppercase$ javac Program.java
    rizzo@ubuntu:0x01/uppercase$ java Program
    false
    true
    false
    false
    true

    rizzo@ubuntu:0x01/uppercase$
```
<br>

Create the `Program.java` class as per the example above.

**Repo:**

-   GitHub repository: `holbertonschool-java`
-   Directory: `0x01/uppercase`
-   File: `Program.java, Character.java`

### 3. Sum

- Write a method that adds two integers and returns the result.  

  - The class must be called `Number`  
  
  - Prototype: `public static int DoSum(int a, int b)`  
  
  - Returns the value of a + b 
<br>

```
    rizzo@ubuntu:0x01/sum$ cat Program.java
    public class Program {
        public static void main(String[] args) {
            System.out.printf("%d\n", Number.DoSum(24, 32));
            System.out.printf("%d\n", Number.DoSum(5, 0));
            System.out.printf("%d\n", Number.DoSum(4, -2));
        }
    }
    rizzo@ubuntu:0x01/sum$
    rizzo@ubuntu:0x01/sum$ ls
    Program.java  Number.java
    rizzo@ubuntu:0x01/sum$ javac Program.java
    rizzo@ubuntu:0x01/sum$ java Program
    56
    5
    2

    rizzo@ubuntu:0x01/sum$
```
<br>

**Repo:**

-   GitHub repository: `holbertonschool-java`
-   Directory: `0x01/sum`
-   File: `Number.java, Program.java`
