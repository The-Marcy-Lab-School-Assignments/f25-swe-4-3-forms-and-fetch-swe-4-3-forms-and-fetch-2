export const renderPokemon = (pokemonObj) => {

    const listItem = document.createElement('li');

    const name = document.createElement('p');
    const types = document.createElement('p');
    const img = document.createElement('img');

    name.textContent = pokemonObj.name;
    types.textContent = pokemonObj.types;
    img.src = pokemonObj.sprite;

    const discoveredList = document.querySelector('#discovered-list');

    listItem.append(img, name, types);


    discoveredList.prepend(listItem); // append = after on the bottom,  or prepend = before/on top

    return null;
}

export const renderError = (msg) => {
    const error = document.querySelector('#error');
    error.textContent = msg;
}

export const renderSuccess = (msg) => {
    const success = document.querySelector('#success');
    success.textContent = msg;
}