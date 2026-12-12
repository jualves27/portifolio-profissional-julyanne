
import { useEffect, useState } from "react";
import { buscarPokemons } from "../services/api";

export default function PokemonSection() {
  const [pokemons, setPokemons] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarPokemons() {
      try {
        const dados = await buscarPokemons();
        setPokemons(dados);
      } catch {
        setErro("Não foi possível carregar os Pokémon. Tente novamente.");
      } finally {
        setCarregando(false);
      }
    }

    carregarPokemons();
  }, []);

  return (
    <section className="bg-[#09090f] border-t border-white/10 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-blue-400 text-sm font-semibold tracking-[0.3em] mb-4">
          INTEGRAÇÃO COM API
        </p>

        <h2 className="text-3xl md:text-5xl font-bold mb-5">
          Explorando dados em tempo real.
        </h2>

        <p className="text-gray-400 max-w-2xl mb-12">
          Uma demonstração de consumo de API utilizando React,
          JavaScript e a PokeAPI.
        </p>

        {carregando && (
          <p className="text-purple-300 animate-pulse">
            Carregando Pokémon...
          </p>
        )}

        {erro && (
          <p className="text-pink-400">{erro}</p>
        )}

        {!carregando && !erro && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {pokemons.map((pokemon) => (
              <article
                key={pokemon.id}
                className="bg-[#11111b] border border-white/10 rounded-2xl p-5 text-center hover:border-purple-400/40 hover:-translate-y-1 transition-all duration-300"
              >
                <p className="text-xs text-gray-500 text-right">
                  #{String(pokemon.id).padStart(3, "0")}
                </p>

                <img
                  src={pokemon.sprites.front_default}
                  alt={pokemon.name}
                  className="w-28 h-28 object-contain mx-auto"
                />

                <h3 className="text-white font-semibold capitalize mt-2">
                  {pokemon.name}
                </h3>

                <p className="text-xs text-purple-300 mt-2 capitalize">
                  {pokemon.types.map((tipo) => tipo.type.name).join(" / ")}
                </p>
              </article>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
