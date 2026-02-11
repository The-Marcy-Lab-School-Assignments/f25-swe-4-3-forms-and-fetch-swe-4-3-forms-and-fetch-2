export const renderPokemon = (pokemonObj) => {

    const listItem = document.createElement('li');

    const name = document.createElement('p');
    const types = document.createElement('p');
    const img = document.createElement('img');

    name.textContent = pokemonObj.name;
    types.textContent = pokemonObj.types;
    img.src = pokemonObj.img;

    const discoveredList = document.querySelector('#discovered-list');

    listItem.append(name, types, img);


    discoveredList.append(listItem);

    return null;
}

export const renderError = (msg) => {
    const error = querySelector('#error');
    error.textContent = msg;
}

export const renderSuccess = (msg) => {
    const success = querySelector('#success');
    success.textContent = msg;
}