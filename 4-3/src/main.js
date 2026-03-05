import { getRandomPokemon, postDiscoveredPokemon } from './fetch-helpers.js';
import { renderPokemon, renderSuccess, renderError } from './dom-helpers.js';

const button = document.querySelector("#discover-button");
const contactForm = document.querySelector('#contact-form');
const send = document.querySelector('#success');
const fail = document.querySelector('#error');


const getAndRenderPokemon = async () => {
  try {
    const { data, error } = await getRandomPokemon();
    console.log(data)

    if (error) {
      return renderError(error.message)
    }


    renderPokemon(data)
    return renderSuccess(data);
  } catch (error) {
    return renderError(error.message);
  }
}

document.addEventListener('DOMContentLoaded', function () {
  getAndRenderPokemon();
});

button.addEventListener('click', () => {
  getAndRenderPokemon()
});

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const name = contactForm.elements.name.value;
  const type = contactForm.elements.type.value;
  const favorite = contactForm.elements.Favorite.value;

  const { data, error } = await postDiscoveredPokemon({ name, type, favorite })

  if (data) {
    send.innerHTML = " "
    send.innerHTML = `${name} has been captured!`
  } else {
    fail.innerHTML = " "
    fail.innerHTML = "Error: unable to capture Pokémon. Please try again later"
  }

  contactForm.reset();
});
