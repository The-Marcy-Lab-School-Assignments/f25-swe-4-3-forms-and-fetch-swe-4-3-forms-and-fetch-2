const getRandomPokemon = async () => {

    const randomId = Math.ceil(Math.random() * 149);
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);


        const data = await response.json();
        const newArr = data.types.map((element) => {
            return element.type.name
        })
        console.log(newArr);
        let pokemonObj = {
            name: data.name,
            types: newArr.toString(),
            sprite: data.sprites.front_default
        }
        return {
            data: pokemonObj,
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
getRandomPokemon();