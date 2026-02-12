import './style.css'
import { getRandomPokemon } from './fetch-helpers.js'
import { renderPokemon, renderSuccess, renderError } from './dom-helpers.js'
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
getAndRenderPokemon()


const button = document.querySelector('#discover-button')
button.addEventListener('click', getAndRenderPokemon)