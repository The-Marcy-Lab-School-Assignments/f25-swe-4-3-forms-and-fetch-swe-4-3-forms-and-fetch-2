export const getRandomPokemon = async () => {
  try {
    const id = Math.ceil(Math.random() * 150);
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    if (!response.ok) {
      throw Error('Fetch Failed')
    }
    const data = await response.json()
    const typesdata = data.types.map(type => type.type.name)

    let pokeObj = ({
      name: data.name,
      types: typesdata.join(", "),
      sprite: data.sprites.front_default
    })
    console.log(pokeObj)

    return {
      data: pokeObj,
      error: null
    }
  }
  catch (error) {
    return {
      data: null,
      error: error
    }
  }
}


export const postDiscoveredPokemon = async (formData) => {
  try {
    const config = {
      method: 'POST',
      body: JSON.stringify(formData),
      headers: {
        'content-type': 'application/json',
        'accept': 'application/json'
      }
    };
    const response = await fetch("https://formspree.io/f/mvzwpdav", config)
    if (!response.ok) {
      throw Error('Fetch Failed')
    }
    const responseData = await response.json()

    return {
      data: responseData,
      error: null
    }
  }
  catch (error) {
    return {
      data: null,
      error: error
    }
  }
}