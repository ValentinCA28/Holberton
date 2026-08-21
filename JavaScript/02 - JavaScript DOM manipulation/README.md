# JavaScript DOM Manipulation

> Holberton · projet #2868 · **Foundations v2.1 - Part 2**  
> https://intranet.hbtn.io/projects/2868

# JavaScript DOM Manipulation

## Resources
### Read or watch:

- [What is JavaScript?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript)
- [Introduction to the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
- [Document Interface](https://developer.mozilla.org/en-US/docs/Web/API/Document)
- [Element Class](https://developer.mozilla.org/en-US/docs/Web/API/Element)
- [Locating DOM elements using selectors](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Selection_and_traversal_on_the_DOM_tree)
- [CSS Selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Selectors)
- [CSS Diner](https://flukeout.github.io/) Play with Selectors
- [DOM Scripting](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting)
- [Network Requests](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Network_requests)
- [What went wrong? Troubleshooting JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_went_wrong)


## Learning Objectives
At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), without the help of Google:

### General 
- How to select HTML elements in JavaScript
- What are differences between ID, class and tag name selectors
- How to modify an HTML element style
- How to get and update an HTML element content
- How to modify the DOM
- How to make a request with XmlHTTPRequest
- How to make a request with Fetch API
- How to listen/bind to DOM events
- How to listen/bind to user events

## Requirements
### General
- Allowed editors: All of them.
- All your files will be interpreted on Chrome browser (version 57.0 or later)
- All your files should end with a new line
- A mandatory `README.md` file with meaningful information about the content, should be placed at the root folder of the project.
- Your code should be `semistandard` compliant
- You are not allowed to use var
- HTML should not reload for each action: DOM manipulation, update values, fetch data…


---

## Tasks

### 0. Color Me

Write a JavaScript script that updates the text color of the `header` element to red (`#FF0000`):

- You must use `document.querySelector` to select the HTML tag

Please test with this HTML file in your browser:

```
javiercito@ubuntu:~/javascript-dom_manipulation$ cat 0-main.html 
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Holberton School</title>
  </head>
  <body>
    <header> 
      First HTML page
    </header>
    <footer>
      Holberton School - 2022
    </footer>
    <script type="text/javascript" src="0-script.js"></script>
  </body>
</html>
javiercito@ubuntu:~/javascript-dom_manipulation$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-dom_manipulation`
-   File: `0-script.js`

**💡 Solution — `0-script.js`**

```javascript
document.querySelector('header').style.color = '#FF0000';
```
### 1. Click and turn red

Write a JavaScript script that updates the text color of the `header` element to red (`#FF0000`) when the user clicks on the tag with id `red_header`:

Please test with this HTML file in your browser:

```
javiercito@ubuntu:~/javascript-dom_manipulation$ cat 1-main.html 
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Holberton School</title>
  </head>
  <body>
    <header> 
      First HTML page
    </header>
    <div id="red_header">Red header</div>
    <footer>
      Holberton School - 2022
    </footer>
    <script type="text/javascript" src="1-script.js"></script>
  </body>
</html>
javiercito@ubuntu:~/javascript-dom_manipulation$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-dom_manipulation`
-   File: `1-script.js`

**💡 Solution — `1-script.js`**

```javascript
document.querySelector('#red_header').addEventListener(
    'click', function() {
        document.querySelector('header').style.color = '#FF0000';
    })
```
### 2. Add `.red` class

Write a JavaScript script that adds the class `red` to the `header` element when the user clicks on the tag with id `red_header`

Please test with this HTML file in your browser:

```
javiercito@ubuntu:~/javascript-dom_manipulation$ cat 2-main.html 
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Holberton School</title>
    <style>
      .red {
        color: #FF0000;
      }
    </style>
  </head>
  <body>
    <header> 
      First HTML page
    </header>
    <div id="red_header">Red header</div>
    <footer>
      Holberton School - 2022
    </footer>
    <script type="text/javascript" src="2-script.js"></script>
  </body>
</html>
javiercito@ubuntu:~/javascript-dom_manipulation$
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-dom_manipulation`
-   File: `2-script.js`

**💡 Solution — `2-script.js`**

```javascript
document.querySelector('#red_header').addEventListener(
    'click', function () {
        document.querySelector('header').classList.add('red');
    });
```
### 3. Toggle classes

Write a JavaScript script that toggles the class of the `header` element when the user clicks on the tag id `toggle_header`:

The `header` element must always have one class: `red` or `green`, never both in the same time and never empty.
If the current class is `red`, when the user click on id `toggle_header` element, the class must be updated to `green` ; and the reverse.

Please test with this HTML file in your browser:

```
javiercito@ubuntu:~/javascript-dom_manipulation$ cat 3-main.html 
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Holberton School</title>
    <style>
      .red {
        color: #FF0000;
      }
      .green {
        color: #00FF00;
      }
    </style>
  </head>
  <body>
    <header class="green"> 
      First HTML page
    </header>
    <div id="toggle_header">Toggle header</div>
    <footer>
      Holberton School - 2022
    </footer>
    <script type="text/javascript" src="3-script.js"></script>
  </body>
</html>
javiercito@ubuntu:~/javascript-dom_manipulation$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-dom_manipulation`
-   File: `3-script.js`

**💡 Solution — `3-script.js`**

```javascript
document.querySelector('#toggle_header').addEventListener('click', function () {
  document.querySelector('header').classList.toggle('red');
  document.querySelector('header').classList.toggle('green');
});
```
### 4. List of elements

Write a JavaScript script that adds a `li` element to a list when the user clicks on the element with id `add_item`:

The new element must be: `<li>Item</li>`
The new element must be added to the `ul` element with class `my_list`

Please test with this HTML file in your browser:

```
javiercito@ubuntu:~/javascript-dom_manipulation$ cat 4-main.html 
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Holberton School</title>
  </head>
  <body>
    <header> 
      First HTML page
    </header>
    <br />
    <div id="add_item">Add item</div>
    <br />
    <ul class="my_list">
      <li>Item</li>
    </ul>
    <footer>
      Holberton School - 2022
    </footer>
    <script type="text/javascript" src="4-script.js"></script>
  </body>
</html>
javiercito@ubuntu:~/javascript-dom_manipulation$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-dom_manipulation`
-   File: `4-script.js`

**💡 Solution — `4-script.js`**

```javascript
document.querySelector('#add_item').addEventListener('click', function () {
    const newItem = document.createElement('li');
    document.querySelector('.my_list').appendChild(newItem);
    newItem.textContent = 'Item';
});
```
### 5. Change the text

Write a JavaScript script that updates the text of the `header` element to `New Header!!!` when the user clicks on the element with id `update_header`

Please test with this HTML file in your browser:

```
javiercito@ubuntu:~/javascript-dom_manipulation$ cat 5-main.html 
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Holberton School</title>
  </head>
  <body>
    <header> 
      First HTML page
    </header>
    <br />
    <div id="update_header">Update the header</div>
    <br />
    <footer>
      Holberton School - 2022
    </footer>
    <script type="text/javascript" src="5-script.js"></script>
  </body>
</html>
javiercito@ubuntu:~/javascript-dom_manipulation$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-dom_manipulation`
-   File: `5-script.js`

**💡 Solution — `5-script.js`**

```javascript
document.querySelector('header').addEventListener('click', function () {
    document.querySelector('#update_header').textContent = 'New Header!!!';    
});
```
### 6. Star wars character

Write a JavaScript script that fetches the character `name` from this URL: `https://swapi-api.hbtn.io/api/people/5/?format=json`

- The name must be displayed in the HTML tag with id `character`.
- You must use the [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API). 
- You probably should read something about [usign Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises) later.

Please test with this HTML file in your browser:

```
javiercito@ubuntu:~/javascript-dom_manipulation$ cat 6-main.html 
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Holberton School</title>
  </head>
  <body>
    <header> 
      Star Wars character
    </header>
    <br />
    <div id="character"></div>
    <br />
    <footer>
      Holberton School - 2022
    </footer>
    <script type="text/javascript" src="6-script.js"></script>
  </body>
</html>
javiercito@ubuntu:~/javascript-dom_manipulation$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-dom_manipulation`
-   File: `6-script.js`

**💡 Solution — `6-script.js`**

```javascript
fetch('https://swapi-api.hbtn.io/api/people/5/?format=json')
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        document.querySelector('#character').textContent = data.name;
    })
    .catch(function (error) {
        console.error('Error:', error);
    })
```
### 7. Star Wars movies

Write a JavaScript script that fetches and lists the `title` for all movies by using this URL: `https://swapi-api.hbtn.io/api/films/?format=json`

- All movie titles must be list in the HTML `ul` element with id `list_movies`
- You must use the Fetch API.

Please test with this HTML file in your browser:

```
javiercito@ubuntu:~/javascript-dom_manipulation$ cat 7-main.html 
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Holberton School</title>
  </head>
  <body>
    <header> 
      Star Wars movies
    </header>
    <br />
    <ul id="list_movies">
    </ul>
    <br />
    <footer>
      Holberton School - 2022
    </footer>
    <script type="text/javascript" src="7-script.js"></script>
  </body>
</html>
javiercito@ubuntu:~/javascript-dom_manipulation$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-dom_manipulation`
-   File: `7-script.js`

**💡 Solution — `7-script.js`**

```javascript
fetch('https://swapi-api.hbtn.io/api/films/?format=json')
.then(function (response) {
    return response.json();
})
.then(function (data) {
    data.results.forEach(function (movie){
        const newLi = document.createElement('li');
        newLi.textContent = movie.title;
        document.querySelector('#list_movies').appendChild(newLi);
    })
})
.catch(function (error) {
    console.error('Error:', error);
})
```
### 8. Say Hello!

Write a JavaScript script that fetches from `https://hellosalut.stefanbohacek.com/?lang=fr` and displays the value of `hello` from that fetch in the HTML element with id `hello`.

- The translation of “hello” must be displayed in the HTML element with id `hello`
- Your script must work when it is imported from the `<head>` tag

Please test with this HTML file in your browser:

```
javiercito@ubuntu:~/javascript-dom_manipulation$ cat 8-main.html 
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Holberton School</title>
    <script type="text/javascript" src="8-script.js"></script>
  </head>
  <body>
    <header> 
      Say Hello!
    </header>
    <br />
    <div id="hello"></div>
    <br />
    <footer>
      Holberton School - 2022
    </footer>
  </body>
</html>
javiercito@ubuntu:~/javascript-dom_manipulation$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-higher_level_programming`
-   Directory: `javascript-dom_manipulation`
-   File: `8-script.js`

**💡 Solution — `8-script.js`**

```javascript
document.addEventListener('DOMContentLoaded', function () {
    fetch('https://hellosalut.stefanbohacek.com/?lang=fr')
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        document.querySelector('#hello').textContent = data.hello;
    })
    .catch(function (error) {
    console.error('Error:', error);
    });
});
```

<!-- solution -->
