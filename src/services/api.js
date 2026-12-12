
const API_URL = "https://pokeapi.co/api/v2";

export async function buscarPokemons() {
  try {
    const resposta = await fetch(`${API_URL}/pokemon?limit=6`);

    if (!resposta.ok) {
      throw new Error("Não foi possível buscar os Pokémon.");
    }

    const dados = await resposta.json();

    const pokemons = await Promise.all(
      dados.results.map(async (pokemon) => {
        const respostaPokemon = await fetch(pokemon.url);

        if (!respostaPokemon.ok) {
          throw new Error("Erro ao buscar os detalhes do Pokémon.");
        }

        return await respostaPokemon.json();
      })
    );

    return pokemons;
  } catch (erro) {
    console.error("Erro ao buscar Pokémon:", erro);
    throw erro;
  }
}
