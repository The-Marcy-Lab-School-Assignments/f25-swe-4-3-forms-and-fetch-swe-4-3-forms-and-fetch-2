export const getRandomPokemon = async () => {

    const randomId = Math.ceil(Math.random() * 150);
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);

        if (!response.ok) {
            throw new Error('Failure');
        }

        const data = await response.json();
        const newArr = data.types.map((element) => {
            return element.type.name
        })

        let pokemonObj = {
            name: data.name,
            types: newArr.toString(),
            sprite: data.sprites.front_default
        }
        console.log(pokemonObj);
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
