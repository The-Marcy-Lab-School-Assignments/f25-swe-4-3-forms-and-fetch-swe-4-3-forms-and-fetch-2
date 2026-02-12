const renderPokemon = (pokemonObj) => {
    const listItem = document.createElement('li')
    const nameHeader = document.createElement('h3')
    const typeParagraph = document.createElement('p')
    const pokemonImg = document.createElement('img')
    nameHeader.textContent = pokemonObj.name
    typeParagraph.textContent = pokemonObj.types
    pokemonImg.src = pokemonObj.sprite
    const container = document.querySelector('#discovered-list')
    listItem.append(nameHeader, typeParagraph, pokemonImg)
    container.append(listItem)
}

const renderError = (msg) => {
    const error = document.querySelector('#error')
    error.textContent = msg
    error.style.display = msg ? 'block' : 'none'
    return null
}

const renderSuccess = (msg) => {
    const success = document.querySelector('#success')
    success.textContent = msg
}

export { renderPokemon, renderSuccess, renderError }