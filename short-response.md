# Short Response Questions

## Question 1: Promise Chaining

The following code logs `undefined` in the second `.then()`. Identify the bug and fix it.

```js
fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
  .then((response) => {
    if (!response.ok) throw Error(`Fetch failed.`);
    const readingPromise = response.json();
  })
  .then((data) => {
    console.log(data); // undefined!
  })
  .catch((error) => console.error(error.message));
```

**Your Answer:**

The bug that makes your code undefined is because it is not in the right **format**. because you never return the `response.json()` from the first `.then()` it made a second `.then()` unable to read the promise. To fix this, simply add a return passing the readingPromise into your second `.then().`

### Example:

```js
  .then((response) => {
    if (!response.ok) throw Error(`Fetch failed.`);
    const readingPromise = response.json();
    return readingPromise // pass data down
  })
  .then((data) => {
    console.log(data); // will log response!
  })
```

## Question 2: Development Servers and CORS

A student opens their `index.html` file directly in the browser (using the `file://` protocol). Their `<script type="module">` tag and `fetch()` call both fail. Explain why, and what they should do instead.

**Your Answer:**

When using the `file://` protocol, both `script` and `fetch()` calls fail because modern web browsers block requests made via the `file:// protocol`, preventing **APIs** like `fetch()` from interacting with online or local files. Instead, you deploy your code over **https** using a **development server**.

## Question 3: The `fetch` Response Object

When we use `fetch()`, why do we check `response.ok` before reading the response body? What kinds of errors does this catch that `.catch()` alone would miss if we skipped this step as shown in the code below:

```js
const response = await fetch(url);
const data = await response.json();
```

**Your Answer:**

We use `response.ok` to check the **status** of the **URL** relating to **2xx HTTP error**, which will determine what happened to the **request**. If we skipped doing this task and received an `error`, then we might start an **asynchronous** process with data we can't read.

## Question 4: Async/Await Conversion

Rewrite the following `.then()`-based code using `async`/`await` with `try`/`catch`:

```js
const getJoke = () => {
  return fetch('https://v2.jokeapi.dev/joke/Programming?type=twopart')
    .then((response) => {
      if (!response.ok) throw Error(`Fetch failed. ${response.status}`);
      return response.json();
    })
    .then((data) => {
      return { data, error: null };
    })
    .catch((error) => {
      return { data: null, error };
    });
};
```

**Your Answer:**

```js
const getJoke = async () => {
  try {
  const response = await fetch('https://v2.jokeapi.dev/joke/Programming?type=twopart')
  
      if (!response.ok) {
      throw Error(`Fetch failed. ${response.status}`);
  }
  const data = await response.json();

      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    };
};
```

## Question 5: `event.preventDefault()` and Form Handling

A student writes a form handler but the data never displays. Their code:

```js
form.addEventListener('submit', (event) => {
  const name = form.elements.name.value;
  document.querySelector('#output').textContent = name;
});
```

What is wrong? What happens when they click submit, and how do they fix it?

**Your Answer:**
The issue is that when a form is **submitted**, it **reloads** the page, which removes the updated text that was **added**. to fix this add a `event.preventDefault()` to stops the browser from refreshing.

## Question 6: Putting It All Together

The steps below describe how to build a form that fetches Pokemon data from `https://pokeapi.co/api/v2/pokemon/{name}` based on the name entered in the form and displays the pokemon's data on the page. The steps are listed in a **random order**. Rearrange them into the correct sequence.

- A. Parse the response body with `await response.json()`
- B. Call `event.preventDefault()` to stop the page from reloading
- C. Check `response.ok` and throw an error if the response failed
- D. Update the DOM with the Pokemon's data
- E. Add a `'submit'` event listener to the form
- F. Handle errors in the `catch` block (display an error message)
- G. Extract the Pokemon name from the form input
- H. Send a GET request with `fetch()` using the Pokemon name in the URL
- I. Reset the form with `form.reset()`
- J. Create the HTML form with a name input and output elements for displaying results

**Your Answer:**

J. Create the HTML form with a name input and output elements for displaying results

E. Add a `'submit'` event listener to the form

B. Call `event.preventDefault()` to stop the page from reloading

G. Extract the Pokemon name from the form input

H. Send a GET request with `fetch()` using the Pokemon name in the URL

C. Check `response.ok` and throw an error if the response failed

A. Parse the response body with `await response.json()`

D. Update the DOM with the Pokemon's data

I. Reset the form with `form.reset()`

F. Handle errors in the `catch` block (display an error message) 