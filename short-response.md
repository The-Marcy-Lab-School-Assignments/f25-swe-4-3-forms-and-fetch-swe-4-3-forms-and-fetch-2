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
- The problem is that we arent returning anything in the first promise, if a handler doesnt explicitly return anything it will return undefined which gets passed to the next then in the chain.


## Question 2: Development Servers and CORS

A student opens their `index.html` file directly in the browser (using the `file://` protocol). Their `<script type="module">` tag and `fetch()` call both fail. Explain why, and what they should do instead.

**Your Answer:**
- Browsers treat every local file as a unique origin. When a fetch call or script tries to access another local file the browser blocks it because **file://** does not support the cors headers that prove the request is safe. To fix this you must serve your files using a local web server so that they are accessed through **http://** or **https:// protocols**


## Question 3: The `fetch` Response Object

When we use `fetch()`, why do we check `response.ok` before reading the response body? What kinds of errors does this catch that `.catch()` alone would miss if we skipped this step as shown in the code below:

```js
const response = await fetch(url);
const data = await response.json();
```

**Your Answer:**
- Fetch calls only trigger `.catch()` if there is a network failure. It doesnt reject for http error status codes like 404 (Not Found) or 500(internal server error).
- Along with the 2 errors mentioned above, other errors  that `.catch()` would miss are, 400 which is a bad request where your request parameters werent formatted properly, and 401 / 404 which means you dont have permission to see that data.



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
- 
```js
const getJoke = async () => {
  try{

    const response = await fetch('https://v2.jokeapi.dev/joke/Programming?type=twopart')
      if (!response.ok){
        throw new Error(`Fetch failed. ${response.status}`); 
      }
    const data = await response.json()
    return { data, error: null };
    } catch (error) {
      return { data: null, error };
  }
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
- The data is never shown because a browsers default behavior is to refresh the page.
- When they click submit the code runs for a second, the text is briefly added to #output then the browser immediately refreshes the page and finally the Js state is wiped clean and the output element is restored to its original state. To fix it you would need to call `event.preventDefault()` at the beginning of the event listener to stop the page from refreshing.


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

- J. Create the HTML form with a name input and output elements for displaying results
- E. Add a `'submit'` event listener to the form
- B. Call `event.preventDefault()` to stop the page from reloading
- G. Extract the Pokemon name from the form input
- H. Send a GET request with `fetch()` using the Pokemon name in the URL
- C. Check `response.ok` and throw an error if the response failed
- A. Parse the response body with `await response.json()`
- D. Update the DOM with the Pokemon's data
- I. Reset the form with `form.reset()`
- F. Handle errors in the `catch` block (display an error message)