# C - printf

> Holberton · projet #2167 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2167

## Background Context

Write your own `printf` function.

<img src="assets/printf.png" />

*^ In this picture, [Kris](https://twitter.com/x/migrate?tok=eyJlIjoiL2tyaXNicmVkZW1laWVyIiwidCI6MTcxNTk2MDA5Mn3BWkzyx1mJWVkvKUPNp%2FYt), and [Jul](https://twitter.com/cyrjulien)*

## Resources

**Read or watch**:

- [Secrets of printf](https://s3.eu-west-3.amazonaws.com/hbtn.intranet/uploads/misc/2022/11/d38f88e96a617135804dca9f9c49632751e06aa7.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIA4MYA5JM5DUTZGMZG%2F20260821%2Feu-west-3%2Fs3%2Faws4_request&X-Amz-Date=20260821T091056Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=418213673d8c9a846bdbccb5051d3b78b666500e497d88e0dc22b6a6f3215dee)
- **Group Projects** concept page (*Don't forget to read this*)
- **Flowcharts** concept page

**man or help**:

- `printf (3)`

## Requirements

### General

- Allowed editors: `vi`, `vim`, `emacs`
- All your files will be compiled on Ubuntu 20.04 LTS using `gcc`, using the options `-Wall -Werror -Wextra -pedantic -std=gnu89`
- All your files should end with a new line
- A `README.md` file, at the root of the folder of the project is mandatory
- Your code should use the `Betty` style. It will be checked using [betty-style.pl](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) and [betty-doc.pl](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl)
- You are not allowed to use global variables
- No more than 5 functions per file
- In the following examples, the `main.c` files are shown as examples. You can use them to test your functions, but you don't have to push them to your repo (if you do we won't take them into account). We will use our own `main.c` files at compilation; do not push your own `main.c` file. Our `main.c` files might be different from the one shown in the examples
- The prototypes of all your functions should be included in your header file called `main.h`
- Don't forget to push your header file
- All your header files should be include guarded

### GitHub
**There should be one project repository per group. If you clone/fork/whatever a project repository with the same name before the second deadline, you risk a 0% score.**

## More Info

### Authorized functions and macros

- `write` (`man 2 write`)
- `malloc` (`man 3 malloc`)
- `free` (`man 3 free`)
- `va_start` (`man 3 va_start`)
- `va_end` (`man 3 va_end`)
- `va_copy` (`man 3 va_copy`)
- `va_arg` (`man 3 va_arg`)


### Compilation

- Your code will be compiled this way:

```
$ gcc -Wall -Werror -Wextra -pedantic -std=gnu89 -Wno-format *.c
```

- As a consequence, be careful not to push any c file containing a `main` function in the root directory of your project (you could have a `test` folder containing all your tests files including `main` functions)
- Our main files will include your main header file (`main.h`): `#include main.h`
- You might want to look at the gcc flag `-Wno-format` when testing with your `_printf` and the standard `printf`. Example of test file that you could use:

```
alex@ubuntu:~/c/printf$ cat main.c 
#include <limits.h>
#include <stdio.h>
#include "main.h"

/**
 * main - Entry point
 *
 * Return: Always 0
 */
int main(void)
{
	int len;
	int len2;
	unsigned int ui;
	void *addr;

	len = _printf("Let's try to printf a simple sentence.\n");
	len2 = printf("Let's try to printf a simple sentence.\n");
	ui = (unsigned int)INT_MAX + 1024;
	addr = (void *)0x7ffe637541f0;
	_printf("Length:[%d, %i]\n", len, len);
	printf("Length:[%d, %i]\n", len2, len2);
	_printf("Negative:[%d]\n", -762534);
	printf("Negative:[%d]\n", -762534);
	_printf("Unsigned:[%u]\n", ui);
	printf("Unsigned:[%u]\n", ui);
	_printf("Unsigned octal:[%o]\n", ui);
	printf("Unsigned octal:[%o]\n", ui);
	_printf("Unsigned hexadecimal:[%x, %X]\n", ui, ui);
	printf("Unsigned hexadecimal:[%x, %X]\n", ui, ui);
	_printf("Character:[%c]\n", 'H');
	printf("Character:[%c]\n", 'H');
	_printf("String:[%s]\n", "I am a string !");
	printf("String:[%s]\n", "I am a string !");
	_printf("Address:[%p]\n", addr);
	printf("Address:[%p]\n", addr);
	len = _printf("Percent:[%%]\n");
	len2 = printf("Percent:[%%]\n");
	_printf("Len:[%d]\n", len);
	printf("Len:[%d]\n", len2);
	_printf("Unknown:[%r]\n");
	printf("Unknown:[%r]\n");
	return (0);
}
alex@ubuntu:~/c/printf$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 -Wno-format *.c
alex@ubuntu:~/c/printf$ ./printf
Let's try to printf a simple sentence.
Let's try to printf a simple sentence.
Length:[39, 39]
Length:[39, 39]
Negative:[-762534]
Negative:[-762534]
Unsigned:[2147484671]
Unsigned:[2147484671]
Unsigned octal:[20000001777]
Unsigned octal:[20000001777]
Unsigned hexadecimal:[800003ff, 800003FF]
Unsigned hexadecimal:[800003ff, 800003FF]
Character:[H]
Character:[H]
String:[I am a string !]
String:[I am a string !]
Address:[0x7ffe637541f0]
Address:[0x7ffe637541f0]
Percent:[%]
Percent:[%]
Len:[12]
Len:[12]
Unknown:[%r]
Unknown:[%r]
alex@ubuntu:~/c/printf$
```

- We strongly encourage you to work all together on a set of tests
- If the task does not specify what to do with an edge case, do the same as `printf`


---

## Tasks

### 0. I'm not going anywhere. You can print that wherever you want to. I'm here and I'm a Spur for life

Write a function that produces output according to a format.

- Prototype: `int _printf(const char *format, ...);`
- Returns: the number of characters printed (excluding the null byte used to end output to strings)
- write output to stdout, the standard output stream
- `format` is a character string. The format string is composed of zero or more directives. See `man 3 printf` for more detail. You need to handle the following conversion specifiers: 
  - `c`
  - `s`
  - `%`
- You don't have to reproduce the buffer handling of the C library `printf` function
- You don't have to handle the flag characters
- You don't have to handle field width
- You don't have to handle precision
- You don't have to handle the length modifiers

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 1. Education is when you read the fine print. Experience is what you get if you don't

Handle the following conversion specifiers:

- `d`
- `i`
- You don't have to handle the flag characters
- You don't have to handle field width
- You don't have to handle precision
- You don't have to handle the length modifiers

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 2. Just because it's in print doesn't mean it's the gospel

Create a man page for your function.

**Repo:**

-   GitHub repository: `holbertonschool-printf`
-   File: `man_3_printf`

**💡 Solution — `man_3_printf`**

```
.TH _PRINTF 3 "November 2025" "Holberton School" "Custom C Library Functions"

.SH NAME
_printf \- custom formatted output conversion

.SH SYNOPSIS
.B #include "main.h"
.PP
.BI "int _printf(const char *" format ", ...);"

.SH DESCRIPTION
The
.BR _printf ()
function produces output according to a
.I format
string that specifies how subsequent arguments (accessed via the variable-argument
facilities of
.BR stdarg (3))
are converted for output.
.PP
This is a custom implementation of the standard C library function
.BR printf (3),
created as part of the Holberton School low-level programming curriculum.

.SS Return Value
Upon successful return,
.BR _printf ()
returns the number of characters printed (excluding the null byte used to end
output to strings).
.PP
If an error occurs or the format string is invalid, the function returns
.BR \-1 .

.SS Format String
The format string is a character string composed of zero or more directives:
ordinary characters (not
.BR % ),
which are copied unchanged to the output stream, and conversion specifications,
each of which results in fetching zero or more subsequent arguments.
.PP
Each conversion specification is introduced by the character
.BR % ,
and ends with a
.I "conversion specifier"
character.

.SH CONVERSION SPECIFIERS
A character that specifies the type of conversion to be applied.
The conversion specifiers and their meanings are:

.TP
.B %c
The
.I int
argument is converted to an
.IR "unsigned char" ,
and the resulting character is written to the standard output.

.TP
.B %s
The
.I "const char *"
argument is expected to be a pointer to an array of character type
(pointer to a string). Characters from the array are written up to
(but not including) a terminating null byte
.RB ( \[aq]\e0\[aq] ).
.IP
If the argument is
.BR NULL ,
the string "(null)" is printed.

.TP
.B %%
A literal
.B %
character is written. No argument is converted.
The complete conversion specification is
.BR %% .

.TP
.B %d, %i
The
.I int
argument is converted to signed decimal notation.

.TP
.B %u
The
.I "unsigned int"
argument is converted to unsigned decimal notation.

.TP
.B %o
The
.I "unsigned int"
argument is converted to unsigned octal notation.

.TP
.B %x
The
.I "unsigned int"
argument is converted to unsigned hexadecimal notation (lowercase).
The digits used are
.BR 0123456789abcdef .

.TP
.B %X
The
.I "unsigned int"
argument is converted to unsigned hexadecimal notation (uppercase).
The digits used are
.BR 0123456789ABCDEF .

.TP
.B %b
The
.I "unsigned int"
argument is converted to unsigned binary notation.
This is a custom conversion specifier specific to this implementation.

.TP
.B %S
The
.I "const char *"
argument is printed as a string, but non-printable characters
(ASCII < 32 or >= 127) are printed as
.B \exHH
where HH is the character's hexadecimal value in uppercase.

.TP
.B %r
The
.I "const char *"
argument is printed in reverse order.
This is a custom conversion specifier specific to this implementation.

.SH RETURN VALUE
Upon successful return,
.BR _printf ()
returns the number of characters printed (excluding the null byte).
.PP
If the
.I format
string is
.B NULL
or ends with an incomplete conversion specification (e.g., ends with \[aq]%\[aq]),
the function returns
.BR \-1 .

.SH EXAMPLES
.SS Basic Usage
.nf
.B #include "main.h"

.B int main(void)
.B {
.B "    _printf(\[dq]Hello, World!\\n\[dq]);"
.B "    return (0);"
.B }
.fi

.SS Multiple Format Specifiers
.nf
.B #include "main.h"

.B int main(void)
.B {
.B "    char letter = \[aq]X\[aq];"
.B "    char *name = \[dq]Holberton\[dq];"
.B "    "
.B "    _printf(\[dq]Character: %c\\n\[dq], letter);"
.B "    _printf(\[dq]String: %s\\n\[dq], name);"
.B "    _printf(\[dq]Progress: 95%%\\n\[dq]);"
.B "    "
.B "    return (0);"
.B }
.fi
.PP
.B Output:
.nf
Character: X
String: Holberton
Progress: 95%
.fi

.SS Return Value Usage
.nf
.B #include "main.h"

.B int main(void)
.B {
.B "    int count;"
.B "    "
.B "    count = _printf(\[dq]Hello, World!\\n\[dq]);"
.B "    _printf(\[dq]Printed %d characters\\n\[dq], count);"
.B "    "
.B "    return (0);"
.B }
.fi

.SS NULL String Handling
.nf
.B #include "main.h"

.B int main(void)
.B {
.B "    char *ptr = NULL;"
.B "    "
.B "    _printf(\[dq]Value: %s\\n\[dq], ptr);"
.B "    /* Output: Value: (null) */"
.B "    "
.B "    return (0);"
.B }
.fi

.SS Number Format Conversions
.nf
.B #include "main.h"

.B int main(void)
.B {
.B "    unsigned int num = 255;"
.B "    "
.B "    _printf(\[dq]Decimal: %d\\n\[dq], 42);"
.B "    _printf(\[dq]Unsigned: %u\\n\[dq], num);"
.B "    _printf(\[dq]Octal: %o\\n\[dq], num);"
.B "    _printf(\[dq]Hex lower: %x\\n\[dq], num);"
.B "    _printf(\[dq]Hex upper: %X\\n\[dq], num);"
.B "    _printf(\[dq]Binary: %b\\n\[dq], 5);"
.B "    "
.B "    return (0);"
.B }
.fi
.PP
.B Output:
.nf
Decimal: 42
Unsigned: 255
Octal: 377
Hex lower: ff
Hex upper: FF
Binary: 101
.fi

.SS Custom String Conversions
.nf
.B #include "main.h"

.B int main(void)
.B {
.B "    _printf(\[dq]Normal: %s\\n\[dq], \[dq]Hello\[dq]);"
.B "    _printf(\[dq]Reverse: %r\\n\[dq], \[dq]Hello\[dq]);"
.B "    _printf(\[dq]Special: %S\\n\[dq], \[dq]Hello\\nWorld\[dq]);"
.B "    "
.B "    return (0);"
.B }
.fi
.PP
.B Output:
.nf
Normal: Hello
Reverse: olleH
Special: Hello\\x0AWorld
.fi

.SH IMPLEMENTATION DETAILS

.SS Architecture
The
.BR _printf ()
function is implemented using a modular architecture:

.TP
.B 1. _printf()
Main entry point that initializes the variadic argument list using
.BR va_start (3),
calls the core engine, and cleans up with
.BR va_end (3).

.TP
.B 2. _core_printf()
Core engine that parses the format string character by character,
identifies conversion specifiers, and dispatches to appropriate handler functions.

.TP
.B 3. get_specifier()
Dispatcher that maps format specifiers to handler functions using a
structure-based function pointer table.

.TP
.B 4. Handler Functions
Individual functions for each format specifier:
.RS
.IP \(bu 3
.BR print_char ()
\- Handles
.B %c
.IP \(bu 3
.BR print_str ()
\- Handles
.B %s
.IP \(bu 3
.BR print_S ()
\- Handles
.B %S
.IP \(bu 3
.BR print_percent ()
\- Handles
.B %%
.IP \(bu 3
.BR print_s_int ()
\- Handles
.B %d
and
.B %i
.IP \(bu 3
.BR print_uns_int ()
\- Handles
.B %u
.IP \(bu 3
.BR print_hex ()
\- Handles
.B %x
.IP \(bu 3
.BR print_HEX ()
\- Handles
.B %X
.IP \(bu 3
.BR print_oct ()
\- Handles
.B %o
.IP \(bu 3
.BR print_bin ()
\- Handles
.B %b
.IP \(bu 3
.BR print_reverse ()
\- Handles
.B %r
.RE

.SS Function Pointer Table
The implementation uses a structure-based dispatch table:
.PP
.nf
.B typedef struct specifier
.B {
.B "    char c;                      /* Format specifier */"
.B "    int (*f)(va_list args);      /* Handler function */"
.B } spe_tab;
.fi

.SS Error Handling
.TP
.B NULL format string
Returns \-1
.TP
.B Incomplete specifier
Returns \-1 if format string ends with \[aq]%\[aq]
.TP
.B NULL string pointer
Prints "(null)" for %s with NULL argument
.TP
.B Unknown specifier
Prints \[aq]%\[aq] and the unknown character literally

.SH FILES
.TP
.B main.h
Header file containing function prototypes and structure definitions
.TP
.B _printf.c
Main function implementation
.TP
.B _core_printf.c
Core parsing and formatting engine
.TP
.B find_specifier.c
Specifier dispatcher using function pointer table
.TP
.B print_char.c
Character conversion handler (%c)
.TP
.B print_str.c
String conversion handler (%s)
.TP
.B print_S.c
String with non-printable character handler (%S)
.TP
.B print_percent.c
Percent sign handler (%%)
.TP
.B print_s_int.c
Signed integer conversion handler (%d, %i)
.TP
.B print_uns_int.c
Unsigned integer conversion handler (%u)
.TP
.B print_hex.c
Hexadecimal conversion handlers (%x, %X)
.TP
.B print_oct.c
Octal conversion handler (%o)
.TP
.B print_bin.c
Binary conversion handler (%b)
.TP
.B print_reverse.c
Reverse string handler (%r)
.TP
.B print_unsigned_base.c
Generic unsigned base conversion utility
.TP
.B _putchar.c
Low-level character output function using
.BR write (2)

.SH COMPILATION
To compile a program using
.BR _printf (),
include all source files:
.PP
.nf
.B gcc \-Wall \-Werror \-Wextra \-pedantic \-std=gnu89 *.c \-o printf_test
.fi

.SH NOTES

.SS Differences from Standard printf()
This custom implementation differs from the standard
.BR printf (3)
in several ways:
.IP \(bu 3
Limited set of conversion specifiers (no %p, %f, %e, %g, %n)
.IP \(bu 3
No support for flags (\-, +, 0, #, space)
.IP \(bu 3
No support for field width or precision modifiers
.IP \(bu 3
No support for length modifiers (h, l, L, etc.)
.IP \(bu 3
No support for pointer or floating-point conversions
.IP \(bu 3
Includes custom conversion specifiers (%b for binary, %r for reverse, %S for special string handling)
.IP \(bu 3
Simplified error handling

.SH BUGS
.IP \(bu 3
No support for field width, precision, or flags
.IP \(bu 3
No support for pointer conversion (%p)
.IP \(bu 3
No support for floating-point conversions (%f, %e, %g)
.IP \(bu 3
Limited error checking compared to standard
.BR printf (3)
.IP \(bu 3
%S conversion returns \-1 for NULL strings instead of printing "(null)"

.SH CONFORMING TO
This implementation is inspired by the C99 standard for
.BR printf (3)
but implements only a subset of its functionality.
It adheres to the Betty coding style guidelines used at Holberton School.

.SH SEE ALSO
.BR printf (3),
.BR write (2),
.BR stdarg (3),
.BR va_start (3),
.BR va_arg (3),
.BR va_end (3)

.SH AUTHORS
.B Gwen PICHOT
<https://github.com/GwenP88>
.PP
.B Valentin PLANCHON
<https://github.com/ValentinCA28>
.PP
Written as part of the Holberton School curriculum.

.SH COPYRIGHT
This is free and unencumbered software released into the educational domain.
.PP
This project is part of the Holberton School low-level programming curriculum
and is intended for educational purposes.

.SH PROJECT INFORMATION
.TP
.B Project:
holbertonschool-printf
.TP
.B Repository:
https://github.com/GwenP88/holbertonschool-printf
.TP
.B Language:
C
.TP
.B Standard:
C89 (ANSI C)
.TP
.B Compiler:
gcc with flags: \-Wall \-Werror \-Wextra \-pedantic \-std=gnu89
.TP
.B Coding Style:
Betty

.SH HISTORY
This project was developed in November 2025 as a collaborative learning
exercise in low-level programming, focusing on variadic functions,
function pointers, and formatted output implementation.

.SH COLOPHON
This page is part of the
.I holbertonschool-printf
project documentation.
A description of the project, information about reporting bugs,
and the latest version of this page can be found at
https://github.com/GwenP88/holbertonschool-printf
```
### 3. With a face like mine, I do better in print #advanced

Handle the following custom conversion specifiers:

- `b`: the unsigned int argument is converted to binary

```
alex@ubuntu:~/c/printf$ cat main.c
#include "main.h"

/**
 * main - Entry point
 *
 * Return: Always 0
 */
int main(void)
{
	_printf("%b\n", 98);
	return (0);
}
alex@ubuntu:~/c/printf$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 main.c
alex@ubuntu:~/c/printf$ ./a.out
1100010
alex@ubuntu:~/c/printf$
```

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 4. What one has not experienced, one will never understand in print #advanced

Handle the following conversion specifiers:

- `u`
- `o`
- `x`
- `X`
- You don't have to handle the flag characters
- You don't have to handle field width
- You don't have to handle precision
- You don't have to handle the length modifiers

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 5. Nothing in fine print is ever good news #advanced

Use a local buffer of 1024 chars in order to call `write` as little as possible.

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 6. My weakness is wearing too much leopard print #advanced

Handle the following custom conversion specifier:

- `S` : prints the string.
- Non printable characters (0 < ASCII value < 32 or >= 127) are printed this way: `\x`, followed by the ASCII code value in hexadecimal (upper case - always 2 characters)

```
alex@ubuntu:~/c/printf$ cat main.c
#include "main.h"

/**
 * main - Entry point
 *
 * Return: Always 0
 */
int main(void)
{
    _printf("%S\n", "Best\nSchool");
    return (0);
}
alex@ubuntu:~/c/printf$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 main.c
alex@ubuntu:~/c/printf$ ./a.out
Best\x0ASchool
alex@ubuntu:~/c/printf$
```

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 7. How is the world ruled and led to war? Diplomats lie to journalists and believe these lies when they see them in prin

Handle the following conversion specifier: `p`.

- You don't have to handle the flag characters
- You don't have to handle field width
- You don't have to handle precision
- You don't have to handle the length modifiers

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 8. The big print gives and the small print takes away #advanced

Handle the following flag characters for non-custom conversion specifiers:

- `+`
- space
- `#`

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 9. Sarcasm is lost in print #advanced

Handle the following length modifiers for non-custom conversion specifiers:

- `l`
- `h`

Conversion specifiers to handle: `d`, `i`, `u`, `o`, `x`, `X`

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 10. Print some money and give it to us for the rain forests #advanced

Handle the field width for non-custom conversion specifiers.

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 11. The negative is the equivalent of the composer's score, and the print the performance #advanced

Handle the precision for non-custom conversion specifiers.

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 12. It's depressing when you're still around and your albums are out of print #advanced

Handle the `0` flag character for non-custom conversion specifiers.

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 13. Every time that I wanted to give up, if I saw an interesting textile, print what ever, suddenly I would see a collec

Handle the `-` flag character for non-custom conversion specifiers.

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 14. Print is the sharpest and the strongest weapon of our party #advanced

Handle the following custom conversion specifier:

- `r` : prints the reversed string

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 15. The flood of print has turned reading into a process of gulping rather than savoring #advanced

Handle the following custom conversion specifier:

- `R`: prints the rot13'ed string

**Repo:**

-   GitHub repository: `holbertonschool-printf`

### 16. * #advanced

All the above options work well together.

**Repo:**

-   GitHub repository: `holbertonschool-printf`

<!-- solution -->
