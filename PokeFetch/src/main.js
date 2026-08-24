import { renderPokemon, renderSuccess, renderError } from './dom-helpers.js';
import { getRandomPokemon, postDiscoveredPokemon } from './fetch-helpers.js';
const discover = document.querySelector('#discover-button');
const captureForm = document.querySelector('#capture-form');


const getAndRenderPokemon = async () => {
    const response = await getRandomPokemon();

    if (response.error) {
        renderError(response.error.message);
        renderSuccess('');
    } else {
        renderPokemon(response.data);
        renderSuccess(`${response.data.name} was discovered!`);
        renderError('');
    }

};

getAndRenderPokemon();

discover.addEventListener(('click'), () => {
    getAndRenderPokemon();
})

captureForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formValues = {
        name: captureForm.elements.name.value,
        types: captureForm.elements.types.value,
        isFavorite: captureForm.elements.isFavorite.checked
    };

    const response = await postDiscoveredPokemon(formValues);

    if (response.error) {
        renderError('Error: unable to capture Pokémon. Please try again later');
        renderSuccess('');
    } else {
        renderSuccess(`${formValues.name} has been captured!`);
        renderError('');
        captureForm.reset();
    }
});