# C - File I/O

> Holberton · projet #2173 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2173

## Resources

**Read or watch**:

- [File descriptors](https://en.wikipedia.org/wiki/File_descriptor) 
- [How to Use the I/O System Calls Open, Close, Read and Write.](https://medium.com/@muirujackson/how-to-use-the-i-o-system-calls-open-close-read-and-write-f6f80dc61e2a)
- [C Programming in Linux Tutorial - open() read() write() Functions](https://www.youtube.com/watch?v=WxNSJAbQ8Ik&ab_channel=DexTutor) 

**man or help**:

- `open`
- `close`
- `read`
- `write`
- `dprintf`

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- Look for the right source of information online
- How to create, open, close, read and write files
- What are file descriptors
- What are the 3 standard file descriptors, what are their purpose and what are their `POSIX` names
- How to use the I/O system calls `open`, `close`, `read` and `write`
- What are and how to use the flags `O_RDONLY`, `O_WRONLY`, `O_RDWR`
- What are file permissions, and how to set them when creating a file with the `open` system call
- What is a system call
- What is the difference between a function and a system call

## Requirements

### General

- Allowed editors: `vi`, `vim`, `emacs`
- All your files will be compiled on Ubuntu 20.04 LTS using `gcc`, using the options `-Wall -Werror -Wextra -pedantic -std=gnu89`
- All your files should end with a new line
- A `README.md` file, at the root of the folder of the project is mandatory
- Your code should use the `Betty` style. It will be checked using [betty-style.pl](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) and [betty-doc.pl](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl)
- You are not allowed to use global variables
- No more than 5 functions per file
- The only C standard library functions allowed are `malloc`, `free` and `exit`. Any use of functions like `printf`, `puts`, `calloc`, `realloc` etc... is forbidden
- Allowed syscalls: `read`, `write`, `open`, `close`
- You are allowed to use [_putchar](https://github.com/hs-hq/_putchar.c/blob/master/_putchar.c)
- You don't have to push `_putchar.c`, we will use our file. If you do it won't be taken into account
- In the following examples, the `main.c` files are shown as examples. You can use them to test your functions, but you don't have to push them to your repo (if you do we won't take them into account). We will use our own `main.c` files at compilation. Our `main.c` files might be different from the one shown in the examples
- The prototypes of all your functions and the prototype of the function `_putchar` should be included in your header file called `main.h`
- Don't forget to push your header file
- All your header files should be include guarded
- Tip: always prefer using symbolic constants (`POSIX`) vs numbers when it makes sense. For instance `read(STDIN_FILENO, ...` vs `read(0, ...`


---

## Tasks

### 0. Tread lightly, she is near

Write a function that reads a text file and prints it to the `POSIX` standard output.

- Prototype: `ssize_t read_textfile(const char *filename, size_t letters);`
- where letters is the number of letters it should read and print
- returns the actual number of letters it could read and print
- if the file can not be opened or read, return `0`
- if `filename` is `NULL` return `0`
- if `write` fails or does not write the expected amount of bytes, return `0`

```
julien@ubuntu:~/File descriptors and permissions$ cat Requiescat 
Requiescat
by Oscar Wilde

Tread lightly, she is near
Under the snow,
Speak gently, she can hear
The daisies grow.

All her bright golden hair
Tarnished with rust,
She that was young and fair
Fallen to dust.

Lily-like, white as snow,
She hardly knew
She was a woman, so
Sweetly she grew.

Coffin-board, heavy stone,
Lie on her breast,
I vex my heart alone,
She is at rest.

Peace, Peace, she cannot hear
Lyre or sonnet,
All my life's buried here,
Heap earth upon it.
julien@ubuntu:~/File descriptors and permissions$ cat 0-main.c
#include <stdio.h>
#include <stdlib.h>
#include "main.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(int ac, char **av)
{
	ssize_t n;

	if (ac != 2)
	{
		dprintf(2, "Usage: %s filename\n", av[0]);
		exit(1);
	}
	n = read_textfile(av[1], 114);
	printf("\n(printed chars: %li)\n", n);
	n = read_textfile(av[1], 1024);
	printf("\n(printed chars: %li)\n", n);
	return (0);
}
julien@ubuntu:~/File descriptors and permissions$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 0-main.c 0-read_textfile.c -o a
julien@ubuntu:~/File descriptors and permissions$ ./a Requiescat 
Requiescat
by Oscar Wilde

Tread lightly, she is near
Under the snow,
Speak gently, she can hear
The daisies grow.
(printed chars: 114)
Requiescat
by Oscar Wilde

Tread lightly, she is near
Under the snow,
Speak gently, she can hear
The daisies grow.

All her bright golden hair
Tarnished with rust,
She that was young and fair
Fallen to dust.

Lily-like, white as snow,
She hardly knew
She was a woman, so
Sweetly she grew.

Coffin-board, heavy stone,
Lie on her breast,
I vex my heart alone,
She is at rest.

Peace, Peace, she cannot hear
Lyre or sonnet,
All my life's buried here,
Heap earth upon it.

(printed chars: 468)
julien@ubuntu:~/File descriptors and permissions$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `file_io`
-   File: `0-read_textfile.c`

**💡 Solution — `0-read_textfile.c`**

```c
#include "main.h"

/**
 * read_textfile - reads a text file and prints it to POSIX stdout
 * @filename: name of the file to read
 * @letters: parameter description
  *
 * Return: the actual number of letters it could read and pri
 */
ssize_t read_textfile(const char *filename, size_t letters)
{
	int fd;
	ssize_t bytes_read, bytes_written;
char *buffer;

	/* Si filename est NULL, retourner 0 */
	if (filename == NULL)
		return (0);

	/* Ouvrir le fichier en lecture seule */
	fd = open(filename, O_RDONLY);
	if (fd == -1)
		return (0);

/* Allouer un buffer pour stocker le contenu */
buffer = malloc(sizeof(char) * letters);
	if (buffer == NULL)
	{
		close(fd);
		return (0);
	}

	/* Lire letters octets du fichier dans le buffer */
	bytes_read = read(fd, buffer, letters);
	if (bytes_read == -1)
	{
		free(buffer);
		close(fd);
		return (0);
	}

	/* Écrire le contenu lu sur la sortie standard */
	bytes_written = write(STDOUT_FILENO, buffer, bytes_read);
	if (bytes_written == -1 || bytes_written != bytes_read)
	{
		free(buffer);
		close(fd);
		return (0);
	}

	/* Libérer le buffer et fermer le fichier */
	free(buffer);
	close(fd);
	/* Retourner le nombre d'octets écrits */
	return (bytes_written);
}
```
### 1. Under the snow

Create a function that creates a file.

- Prototype: `int create_file(const char *filename, char *text_content);`
- where `filename` is the name of the file to create and `text_content` is a `NULL` terminated string to write to the file
- Returns: `1` on success, `-1` on failure (file can not be created, file can not be written, `write` "fails", etc...)
- The created file must have those permissions: `rw-------`. If the file already exists, do not change the permissions.
- if the file already exists, truncate it
- if `filename` is `NULL` return `-1`
- if `text_content` is `NULL` create an empty file

```
julien@ubuntu:~/File descriptors and permissions$ cat 1-main.c
#include <stdio.h>
#include <stdlib.h>
#include "main.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(int ac, char **av)
{
	int res;

	if (ac != 3)
	{
		dprintf(2, "Usage: %s filename text\n", av[0]);
		exit(1);
	}
	res = create_file(av[1], av[2]);
	printf("-> %i)\n", res);
	return (0);
}
julien@ubuntu:~/File descriptors and permissions$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 1-main.c 1-create_file.c -o b
julien@ubuntu:~/File descriptors and permissions$ ./b hello world
-> 1)
julien@ubuntu:~/File descriptors and permissions$ ls -l hello
-rw------- 1 julien julien 5 Dec  3 14:28 hello
julien@ubuntu:~/File descriptors and permissions$ cat hello 
worldjulien@ubuntu:~/File descriptors and permis$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `file_io`
-   File: `1-create_file.c`

**💡 Solution — `1-create_file.c`**

```c
#include "main.h"
#include <unistd.h>
#include <fcntl.h>

/**
 * create_file - Creates a file with rw------- permissions and writes content
 * @filename: Name of the file to create
 * @text_content: NULL terminated string to write in the file
 *
 * Return: 1 on success, -1 on failure
 */
int create_file(const char *filename, char *text_content)
{
	int fd;
	ssize_t written;
	unsigned int len = 0;

	/* Si filename est NULL, échec */
	if (filename == NULL)
		return (-1);

	/* Ouvrir/créer: écriture seule, tronquer, permissions rw------- (0600) */
	fd = open(filename, O_WRONLY | O_CREAT | O_TRUNC, 0600);
	if (fd == -1)
		return (-1);

	/* Si text_content est NULL, créer un fichier vide */
	if (text_content == NULL)
	{
		close(fd);
		return (1);
	}

	/* Calculer la longueur du texte manuellement */
	while (text_content[len])
		len++;

	/* Écrire tout le contenu dans le fichier */
	written = write(fd, text_content, len);
	if (written == -1 || (unsigned int)written != len)
	{
		close(fd);
		return (-1);
	}

	/* Fermer le fichier et retourner succès */
	close(fd);
	return (1);
}
```
### 2. Speak gently, she can hear

Write a function that appends text at the end of a file.

- Prototype: `int append_text_to_file(const char *filename, char *text_content);`
- where `filename` is the name of the file and `text_content` is the `NULL` terminated string to add at the end of the file
- Return: `1` on success and `-1` on failure
- Do not create the file if it does not exist
- If `filename` is `NULL` return `-1`
- If `text_content` is `NULL`, do not add anything to the file. Return `1` if the file exists and `-1` if the file does not exist or if you do not have the required permissions to write the file

```
julien@ubuntu:~/File descriptors and permissions$ cat 2-main.c
#include <stdio.h>
#include <stdlib.h>
#include "main.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(int ac, char **av)
{
	int res;

	if (ac != 3)
	{
		dprintf(2, "Usage: %s filename text\n", av[0]);
		exit(1);
	}
	res = append_text_to_file(av[1], av[2]);
	printf("-> %i)\n", res);
	return (0);
}
julien@ubuntu:~/File descriptors and permissions$ echo -n Hello > hello
julien@ubuntu:~/File descriptors and permissions$ ls -l hello
-rw-rw-r-- 1 julien julien 5 Dec  3 14:48 hello
julien@ubuntu:~/File descriptors and permissions$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 2-main.c 2-append_text_to_file.c -o c
julien@ubuntu:~/File descriptors and permissions$ ./c hello " World!
> "
-> 1)
julien@ubuntu:~/File descriptors and permissions$ cat hello 
Hello World!
julien@ubuntu:~/File descriptors and permissions$
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `file_io`
-   File: `2-append_text_to_file.c`

**💡 Solution — `2-append_text_to_file.c`**

```c
#include "main.h"

/**
 * append_text_to_file - appends text at the end of a file
 * @filename: size/length parameter
 * @text_content: text_content parameter
 *
 * Description: Uses the following local variables:
 *   - fd: file descriptor
 *   - written: written variable
 *   - len: length of string
 *
 * Return: 1 if the file exists and -1 if the file does not exist or if you do
 * not have the required permissions to write the file
 */
int append_text_to_file(const char *filename, char *text_content)
{
	int fd;
	ssize_t written;
	size_t len = 0;

	/* Si filename est NULL, échec */
	if (filename == NULL)
	{
		return (-1);
	}

	/* Ouvrir le fichier en mode écriture + ajout à la fin */
	fd = open(filename, O_WRONLY | O_APPEND);
	if (fd == -1)
	{
		return (-1);
	}

	/* Si text_content n'est pas NULL, l'écrire */
	if (text_content != NULL)
	{
		/* Calculer la longueur du texte */
		while (text_content[len])
		{
			len++;
		}

		/* Écrire le texte à la fin du fichier */
		written = write(fd, text_content, len);
		if (written == -1)
		{
			close(fd);
			return (-1);
		}
	}

	/* Fermer le fichier et retourner succès */
	close(fd);
	return (1);
}
```
### 3. cp

Write a program that copies the content of a file to another file.

- Usage: `cp file_from file_to`
- if the number of argument is not the correct one, exit with code `97` and print `Usage: cp file_from file_to`, followed by a new line, on the `POSIX` standard error
- if `file_to` already exists, truncate it
- if `file_from` does not exist, or if you can not read it, exit with code `98` and print `Error: Can't read from file NAME_OF_THE_FILE`, followed by a new line, on the `POSIX` standard error
  - where `NAME_OF_THE_FILE` is the first argument passed to your program
- if you can not create or if `write` to `file_to` fails, exit with code `99` and print `Error: Can't write to NAME_OF_THE_FILE`, followed by a new line, on the `POSIX` standard error
  - where `NAME_OF_THE_FILE` is the second argument passed to your program
- if you can not close a file descriptor , exit with code `100` and print `Error: Can't close fd FD_VALUE`, followed by a new line, on the `POSIX` standard error
  - where `FD_VALUE` is the value of the file descriptor
- Permissions of the created file: `rw-rw-r--`. If the file already exists, do not change the permissions
- You must read `1,024` bytes at a time from the `file_from` to make less system calls. Use a buffer
- You are allowed to use `dprintf`

```
julien@ubuntu:~/File descriptors and permissions$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 3-cp.c -o cp
julien@ubuntu:~/File descriptors and permissions$ cat incitatous 
Why you should think twice before putting pictures on social media.
(What you always wanted to know about @Incitatous)
#PrivacyAware
http://imgur.com/a/Mq1tc
julien@ubuntu:~/File descriptors and permissions$ ./cp incitatous Incitatous
julien@ubuntu:~/File descriptors and permissions$ ls -l Incitatous 
-rw-rw-r-- 1 julien julien 158 Dec  3 15:39 Incitatous
julien@ubuntu:~/File descriptors and permissions$ cat Incitatous 
Why you should think twice before putting pictures on social media.
(What you always wanted to know about @Incitatous)
#PrivacyAware
http://imgur.com/a/Mq1tc
julien@ubuntu:~/File descriptors and permissions$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `file_io`
-   File: `3-cp.c`

**💡 Solution — `3-cp.c`**

```c
#include "main.h"
#include <fcntl.h>

#define BUFFER_SIZE 1024

/**
 * close_file - closes a file descriptor with error checking
 * @fd: file descriptor to close
 *
 * Return: void
 */
void close_file(int fd)
{
	int result;

	/* Fermer le descripteur de fichier */
	result = close(fd);
	/* Si la fermeture échoue, afficher l'erreur et sortir */
	if (result == -1)
	{
		dprintf(STDERR_FILENO, "Error: Can't close fd %d\n", fd);
		exit(100);
	}
}

/**
 * copy_content - copies content from one file to another
 * @fd_from: source file descriptor
 * @fd_to: destination file descriptor
 * @file_to: destination file name for error messages
 * @file_from: source file name for error messages
 *
 * Return: void
 */
void copy_content(int fd_from, int fd_to, char *file_to, char *file_from)
{
	char buffer[BUFFER_SIZE];
	ssize_t bytes_read, bytes_written;

	/* Lire et écrire par blocs de BUFFER_SIZE octets */
	while ((bytes_read = read(fd_from, buffer, BUFFER_SIZE)) > 0)
	{
		/* Écrire les octets lus dans le fichier de destination */
		bytes_written = write(fd_to, buffer, bytes_read);
		/* Si l'écriture échoue ou est incomplète */
		if (bytes_written != bytes_read)
		{
			dprintf(STDERR_FILENO, "Error: Can't write to %s\n", file_to);
			close(fd_from);
			close(fd_to);
			exit(99);
		}
	}

	/* Si la lecture échoue */
	if (bytes_read == -1)
	{
		dprintf(STDERR_FILENO, "Error: Can't read from file %s\n", file_from);
		close(fd_from);
		close(fd_to);
		exit(98);
	}
}

/**
 * main - copies the content of a file to another file
 * @argc: argument count
 * @argv: argument vector (file_from file_to)
 *
 * Return: 0 on success, 97-100 on error
 */
int main(int argc, char *argv[])
{
	int fd_from, fd_to;

	/* Vérifier le nombre d'arguments */
	if (argc != 3)
	{
		dprintf(STDERR_FILENO, "Usage: cp file_from file_to\n");
		exit(97);
	}

	/* Ouvrir le fichier source en lecture seule */
	fd_from = open(argv[1], O_RDONLY);
	if (fd_from == -1)
	{
		dprintf(STDERR_FILENO, "Error: Can't read from file %s\n", argv[1]);
		exit(98);
	}

	/* Créer/ouvrir le fichier destination en écriture, permissions rw-rw-r-- */
	fd_to = open(argv[2], O_CREAT | O_WRONLY | O_TRUNC, 0664);
	if (fd_to == -1)
	{
		dprintf(STDERR_FILENO, "Error: Can't write to %s\n", argv[2]);
		close(fd_from);
		exit(99);
	}

	/* Copier le contenu du fichier source vers le fichier destination */
	copy_content(fd_from, fd_to, argv[2], argv[1]);

	/* Fermer les deux fichiers */
	close_file(fd_from);
	close_file(fd_to);

	return (0);
}
```

<!-- solution -->
