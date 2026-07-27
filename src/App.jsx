import { useState } from "react";
import SearchPokemon from "./components/SearchPokemon";
import PokemonCard from "./components/PokemonCard";
import pokemonbg from "./assets/pokemonbg.png";

function App() {
  const [search, setSearch] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchPokemon = () => {
    setLoading(true);
    setError("");

    fetch(`https://pokeapi.co/api/v2/pokemon/${search}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to find Pokemon");
        }
        return response.json();
      })
      .then((pokemonData) => {
        fetch(`https://pokeapi.co/api/v2/pokemon-species/${search}`)
          .then((response) => response.json())
          .then((speciesData) => {
            const description = speciesData.flavor_text_entries.find(
              (entry) => entry.language.name === "en",
            );
            setPokemon({
              ...pokemonData,
              description: description
                ? description.flavor_text.replace(/\n|\f/g, " ")
                : "No description available",
            });
          });
      })
      .catch((error) => {
        setPokemon(null);
        setError(error.message);
      })

      .finally(() => {
        setLoading(false);
      });
  };
  return (
    <div
      className="
      min-h-screen
      bg-cover
      bg-center
      flex
      items-center
      justify-center
      p-8
      relative
    "
      style={{ backgroundImage: `url(${pokemonbg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Main Layout */}
      <div
        className="
        relative
        z-10
        w-full
        max-w-6xl
        bg-white/80
        backdrop-blur-xl
        rounded-3xl
        shadow-2xl
        p-8
      "
      >
        {/* Title */}
        <div className="text-center mb-8">
          <h1
            className="
            text-5xl
            font-black
            text-gray-800
          "
          >
            ⚡ Pokémon Explorer
          </h1>

          <p className="text-gray-600 mt-2">Search and discover Pokémon</p>
        </div>

        {/* Horizontal Layout */}
        <div
          className="
          grid
          md:grid-cols-1
          gap-8
         justify-items-center
        "
        >
          {/* Left Side */}
          <div
            className="
            bg-white/70
            rounded-3xl
            p-6
            shadow-lg
            
          "
          >
            <h2 className="text-2xl font-bold mb-4">🔍 Search Pokémon</h2>

            <SearchPokemon
              search={search}
              setSearch={setSearch}
              searchPokemon={searchPokemon}
            />

            {loading && (
              <p className="mt-4 text-yellow-600 font-bold">🔍 Searching...</p>
            )}

            {error && <p className="mt-4 text-red-500 font-bold">❌ {error}</p>}
          </div>

          {/* Right Side */}
          <div>
            <PokemonCard pokemon={pokemon} />
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;
