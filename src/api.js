import axios from 'axios';

const POKEMON_API_URL = 'https://pokeapi.co/api/v2/pokemon?limit=151';

export const getPokemons = async () => {
  const response = await axios.get(POKEMON_API_URL);

  const pokemonData = await Promise.all(
    response.data.results.map(async (pokemon) => {
      const detailsResponse = await axios.get(pokemon.url);
      const { id, name, weight, sprites, types } = detailsResponse.data;

      return {
        id,
        name: name.charAt(0).toUpperCase() + name.slice(1),
        weight,
        image:
          sprites.other?.['official-artwork']?.front_default || sprites.front_default,
        type: types.map(({ type }) => type.name).join(', '),
      };
    }),
  );

  return pokemonData;
};
