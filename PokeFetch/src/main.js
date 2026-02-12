import { renderPokemon, renderSuccess, renderError } from './dom-helpers.js';
import { getRandomPokemon } from './fetch-helpers.js';
const discover = document.querySelector('#discover-button');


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