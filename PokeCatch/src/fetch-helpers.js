const getRandomPokemon = async () => {
    const randomId = Math.ceil(Math.random() * 150);
    console.log(randomId)
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
        console.log(response)
        if (!response.ok) {
            throw Error(`Fetch failed. ${response.status} ${response.statusText}`)
        }
        const data = await response.json();
        console.log(data)
        const typeString = data.types.map((element) => {
            return element.type.name
        }).join(', ')
        let pokemonObj = {
            name: data.name,
            types: typeString,
            sprite: data.sprites.front_default
        }
        return {
            data: pokemonObj,
            error: null,
        }
    }
    catch (error) {
        return {
            data: null,
            error: error
        }
    }
}
export { getRandomPokemon }
// console.log(await getRandomPokemon())