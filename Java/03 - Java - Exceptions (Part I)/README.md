# Java - Exceptions (Part I)

> Holberton · projet #3247 · **Java**  
> https://intranet.hbtn.io/projects/3247

## Resources

**Read and watch the texts and videos below. These are essential for completing the Quiz and Tasks of this project:**

- [Exceptions: try, catch](https://intranet.hbtn.io/rltoken/c0jA-ZVaXnQUCPbRghyKVA)
- [Exceptions: multiple catch](https://intranet.hbtn.io/rltoken/mYQfyldXX7ofu1AxqVkjhw)
- [Exceptions: finally](https://intranet.hbtn.io/rltoken/bd0j7ztdicEyhu9Fg3RlDw)
- [Exceptions: stacktrace and throws](https://intranet.hbtn.io/rltoken/_x03AKqoVkbDjM-p10YTDg)

**Additional material to deepen your understanding of this project:**

- [Exception Handling in Java](https://intranet.hbtn.io/rltoken/tCMDWJNlv-DR8QR-Yy-MHw)
- [Checked Exceptions versus Unchecked Exceptions: Working with Exceptions](https://intranet.hbtn.io/rltoken/-_OxoGZheOhT4pps3PL53A)

**Official sites about the topic of this project:**

- [The Java™ Tutorials - Lesson: Exceptions](https://intranet.hbtn.io/rltoken/VDh1phoGEFB6K11LhAryxQ)

---

## Learning Objectives

By the end of this course, you are expected to be able to [explain to anyone](https://intranet.hbtn.io/rltoken/F7mJKI49qgXq44BSfb2Htg), **without the help of Google**:  

### General

* What exceptions are and when to use them
* The purpose of catching exceptions
* How to handle exceptions
* How to use `try`, `catch`, `finally`, `throws`
* How to throw built-in exceptions
* When to implement cleanup actions after exceptions occur
* What a checked exception is
* What an unchecked exception is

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

### 0. Integer division

Write a function that divides 2 integers and prints the result.

- Class: `Number`
	- Prototype: `public static void todivide(int a, int b)`
	- You must use `try`, `catch`, and `finally`
	- The result of the division must be printed in the `finally` block in the format provided in the example.
<br>

```
    rizzo@ubuntu:0x02/division$ cat Program.java
    public class Program {
        public static void main(String[] args) {
            int a, b;

            a = 4;
            b = 3;
            Number.todivide(a, b);
            System.out.println();

            a = 9;
            b = 0;
            Number.todivide(a, b);
        }
    }
    rizzo@ubuntu:0x02/division$
    rizzo@ubuntu:0x02/division$ ls
    Program.java  Number.java
    rizzo@ubuntu:0x02/division$ javac Program.java
    rizzo@ubuntu:0x02/division$ java Program
    4 / 3 = 1

    It is not possible to divide by zero.
    9 / 0 = 0

    rizzo@ubuntu:0x02/division$
```
<br>

**Repo:**

-   GitHub repository: `holbertonschool-java`
-   Directory: `0x02/division`
-   File: `Number.java, Program.java`

### 1. Square Area

Write a function that calculate a square's area and prints the result.

- Classe: `Square`  
    - Prototype: `public static double area(double side)`  
    - Check if side is a positive value. If not, throw an exception of type`java.lang.IllegalArgumentException` with the message:  
          `Side must have a positive value`.  
    - If the value is positive, return the calculation of the square's area.
<br>

```
    rizzo@ubuntu:0x02/square$ cat Program.java
    public class Program {
        public static void main(String[] args) {
            try {
                double side1 = -5;
                double result = Square.area(side1);
                System.out.println(result);
            } catch (Exception ex) {
                System.out.println(ex.getMessage());
            }

            try {
                double side2 = 3;
                double result = Square.area(side2);
                System.out.println(result);
            } catch (Exception ex) {
                System.out.println(ex.getMessage());
            }
        }
    }
    rizzo@ubuntu:0x02/square$
    rizzo@ubuntu:0x02/square$ ls
    Program.java  Square.java
    rizzo@ubuntu:0x02/square$ javac Program.java
    rizzo@ubuntu:0x02/square$ java Program
    Side must have a positive value
    9.0

    rizzo@ubuntu:0x02/square$
```
<br>

**Repo:**

-   GitHub repository: `holbertonschool-java`
-   Directory: `0x02/square`
-   File: `Square.java, Program.java`
