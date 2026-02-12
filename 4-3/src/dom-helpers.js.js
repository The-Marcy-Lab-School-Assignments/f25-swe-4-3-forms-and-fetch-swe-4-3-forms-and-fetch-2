const errorMessage = document.querySelector('#error');
const successMessage = document.querySelector('#success');
const currantCard = document.querySelector('#card');
const cards = document.querySelector('#discovered-list');

export const renderPokemon = (pokemonObj) => {
  currantCard.innerHTML = '';

  const li = document.createElement('li');

  li.dataset.pokemonId = pokemon.name

  const sprite = document.createElement('img');
  sprite.src = pokemonObj.sprite
  sprite.alt = pokemonObj.name

  const h3 = document.createElement('h3');
  h3.textContent = pokemonObj.name;

  const types = document.createElement('p');
  types.textContent = pokemonObj.types.join(' ')

  li.append(sprite, h3, types);
  cards.append(li);
}

export const renderError = (msg) => {
  errorMessage.classList.remove('hidden');
  errorMessage.textContent = msg;
  successMessage.classList.add('hidden');

}

export const renderSuccess = (msg) => {
  successMessage.classList.remove('hidden');
  successMessage.textContent = `${msg.name} was discovered!`;
  errorMessage.classList.add('hidden');

}