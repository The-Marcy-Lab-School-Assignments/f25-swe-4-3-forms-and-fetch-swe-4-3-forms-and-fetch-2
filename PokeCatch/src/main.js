import './style.css'
import { getRandomPokemon } from './fetch-helpers.js'
import { renderPokemon, renderSuccess, renderError } from './dom-helpers.js'
import { getRandomPokemon, postDiscoveredPokemon } from './fetch-helpers.js'


const getAndRenderPokemon = async () => {
  const { data, error } = await getRandomPokemon()
  if (error) {
    renderError(error.message)
    renderSuccess('')
  } else {
    renderSuccess(`${data.name} was discovered!`)
    renderError('')
    renderPokemon(data)
  }
}

const form = document.querySelector('#poke-form');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const formValues = {
    name: formData.get('name'),
    type: formData.get('type'),
    favorite: formData.get('favorite') === 'on'
  };

  const { data, error } = await postDiscoveredPokemon(formValues);

  if (data) {
    renderSuccess(`${formValues.name} has been captured!`);
    renderError('');
    form.reset();
  } else {
    renderError("Error: unable to capture Pokémon. Please try again later");
    renderSuccess('');
  }
});
getAndRenderPokemon()


const button = document.querySelector('#discover-button')
button.addEventListener('click', getAndRenderPokemon)