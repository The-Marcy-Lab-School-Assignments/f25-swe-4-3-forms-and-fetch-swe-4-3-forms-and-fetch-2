export const getRandomPokemon = async () => {
  const id = Math.floor(Math.random() * 150)
  try {
    const pokemon = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)

    if (!pokemon.ok) {
      throw Error(`Fetch failed. ${pokemon.status} ${pokemon.statusText}`)
    }
    const data = await pokemon.json();
    const typesdata = data.types.map(type => type.type.name)

    let pokeObj = ({
      name: data.name,
      types: typesdata,
      sprite: data.sprites.front_default
    })
    console.log(pokeObj)

    return { data: pokeObj, error: null };
  } catch (error) {
    console.log("Error found! " + error.message)
    return { data: null, error: error }
  }
}



