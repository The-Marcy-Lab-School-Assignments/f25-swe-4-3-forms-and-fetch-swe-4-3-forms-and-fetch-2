import { getRandomPokemon } from './fetch-helpers.js';
import { renderPokemon, renderSuccess, renderError } from './dom-helpers.js';

const button = document.querySelector("#discover-button");

const getAndRenderPokemon = async () => {
  try {
    const response = await fetch(getRandomPokemon());
    console.log(response)

    if (!response.ok) {
      throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
    }
    //
    const data = await response.json();

    renderPokemon(data)
    return renderSuccess(data);
  } catch (error) {
    return renderError(data)
  }
}

document.addEventListener('DOMContentLoaded', function () {
  getAndRenderPokemon();
});

button.addEventListener('click', () => {
  getAndRenderPokemon();
});
console.log(getAndRenderPokemon())