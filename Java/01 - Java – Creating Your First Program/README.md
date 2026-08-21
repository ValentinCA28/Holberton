# Java – Creating Your First Program

> Holberton · projet #3244 · **Java**  
> https://intranet.hbtn.io/projects/3244

## Resources

Read or watch:

- [Java: Everything You Need to Know to Get Started](https://web.archive.org/sry)
- [What is the Difference Between JRE and JDK?](https://www.youtube.com/watch?v=fDXMo3lX-Ug&ab_channel=IBMTechnology)
- [The Java Programming Language Platforms](https://docs.oracle.com/javaee/6/firstcup/doc/gkhoy.html)

---

## Learning Objectives

At the end of this course, it is expected that you will be able to explain to anyone, **without the help of Google** :  

### General

- What are the Java development platforms?
- What is the difference between the Java Runtime Environment (JRE) and Java Development Kit (JDK) packages?
- What is bytecode?
- What is the role of the _Java Virtual Machine (JVM)_?
- How to compile a Java source code using  `javac`
- How to run a compiled Java code
- How to create variables and constants
- What are the primitive types in Java
- How to read data using input commands
- How to print text and variables using `System.out.print`, `System.out.println` e `System.printf`
- How Strings work and their methods
- How to work with arrays
- How to split strings in Java


---

## Requirements

### Java Tasks

- Allowed editors: `Visual Studio Code`, `Eclipse`, `IntelliJ IDEA`, `NetBeans`
- Programs must not contain `package`, which are typically included by IDEs.
- Only the source code file with a `.java` extension should be uploaded.
- All files must be compiled on Ubuntu 20.04 LTS using `javac`
- A `README.md` file in the root of the project folder is mandatory

---


---

## Tasks

### 0. 0-Print

Write a Java program that prints exactly "Holberton School" followed by a new line.

Use the method  `System.out.println`  
<br>

```
$ printc -cp . Println.java
$ java Println
Holberton School
$
```
<br>

**Repo:**

-   GitHub repository: `holbertonschool-java`
-   Directory: `0x00-java-hello_world`
-   File: `Println.java`

**💡 Solution — `Println.java`**

```java
public class Println {
    public static void main(String[] args) {
        System.out.println("Holberton School");
    }
}
```
### 1. Print Integer Variable

* Write a Java code to print `Pennsylvania Avenue`, followed by the value stored in an  `int` variable called `number`, followed by a new line. 
<br>

```
$ java PrintIntegerVariable.java
Pennsylvania Avenue, 1600
$
```
<br>

**Repo:**

-   GitHub repository: `holbertonschool-java`
-   Directory: `0x00-java-hello_world`
-   File: `PrintIntegerVariable.java`

**💡 Solution — `PrintIntegerVariable.java`**

```java
public class PrintIntegerVariable {
    public static void main(String[] args) {
        int number = 1600;
        System.out.println("Pennsylvania Avenue, " + number);
    }
}
```
### 2. Print Float Variable

* Write a Java code with a `float` variable containing the value of `pi` to 5 decimal places and print this variable with a precision of 3 digits.

    - Your program must contain exactly 6 lines.
    - The output of your program must be exactly `Pi Value:` followed by the value with 3 digits of precision, followed by a new line.

```
$ java PrintFloatVariable.java
Pi Value: 3.142
$
```
<br>

**Repo:**

-   GitHub repository: `holbertonschool-java`
-   Directory: `0x00-java-hello_world`
-   File: `PrintFloatVariable.java`

**💡 Solution — `PrintFloatVariable.java`**

```java
public class PrintFloatVariable {
    public static void main(String[] args) {
        float pi = 3.14159f;
        System.out.printf("Pi Value: %.3f%n", pi);
    }
}
```
### 3. Print String Variable

* Write a Java code with a variable called `text` of type `String` containing the value `Holberton School` and print this variable 3 times, followed by its first 9 characters.

    - Your program must contain exactly 6 lines.
    - The output of your program must be:
      - The value of the `text` variable printed twice.
      - Followed by a new line.
      - The word `Holberton` extracted from the `text` variable using the `substring` method.
      - Followed by a new line.
    - It is not allowed to use any loop statements.

output:

```
$ java PrintStringVariable.java
Holberton School
Holberton School
Holberton
$
```
<br>

**Repo:**

-   GitHub repository: `holbertonschool-java`
-   Directory: `0x00-java-hello_world`
-   File: `PrintStringVariable.java`

**💡 Solution — `PrintStringVariable.java`**

```java
public class PrintStringVariable {
    public static void main(String[] args) {
        String text = "Holberton School";
        System.out.println(text + "\n" + text);
        System.out.println(text.substring(0, 9));
    } }
```
### 4. Concatenation

* Write a Java code with a variable called `text1`  of type  `String` containing the value `Holberton`, and another variable called `text2`  of type `String` containing the value `School`

* Your program must print the following sentence : `Welcome to Holberton School !`, but your code should only print one `String` variable, Therefore, your code must create a variable that concatenates the two variables, `text1` and `text2`.
    - Your program must contain exactly 8 lines.
    - It is not allowed to use any loop statements. 
<br>

```
$ java PrintStringConcat
Welcome to Holberton School !
$
```
<br>

**Repo:**

-   GitHub repository: `holbertonschool-java`
-   Directory: `0x00-java-hello_world`
-   File: `PrintStringConcat.java`

**💡 Solution — `PrintStringConcat.java`**

```java
public class PrintStringConcat {
    public static void main(String[] args) {
        String text1 = "Holberton";
        String text2 = "School";
        String result = "Welcome to " + text1 + " " + text2 + " !";
        System.out.println(result);
    }
}
```
### 5. Formatting Numbers

* Complete the code below:

```
    public class PrintFormattingNumbers {
        public static void main(String[] args) {
    		float tax = 0.2456f;
	    	float value = 7654.321f;
		    // INCLUDE YOUR CODE HERE. REMOVE THIS LINE.
        }
    }
```

 So that the following output is printed:  

```
$ java PrintFormattingNumbers
Value: $7,654.32
Tax: 0.25%
$
```

<br>

**Repo:**

-   GitHub repository: `holbertonschool-java`
-   Directory: `0x00-java-hello_world`
-   File: `PrintFormattingNumbers.java`

**💡 Solution — `PrintFormattingNumbers.java`**

```java
public class PrintFormattingNumbers {
    public static void main(String[] args) {
        float tax = 0.2456f;
        float value = 7654.321f;
        System.out.printf("Value: $%,.2f%n", value);
        System.out.printf("Tax: %.2f%%%n", tax);
    }
}
```

<!-- solution -->
