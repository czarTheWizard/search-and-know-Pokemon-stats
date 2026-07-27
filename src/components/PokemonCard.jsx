function PokemonCard({ pokemon }) {
  if (!pokemon) return null;

  const typeColors = {
    electric: "bg-yellow-400",
    fire: "bg-red-500",
    water: "bg-blue-500",
    grass: "bg-green-500",
    psychic: "bg-pink-500",
    ice: "bg-cyan-400",
    dragon: "bg-purple-600",
  };

  return (
    <div
      className="
      bg-white/90
      backdrop-blur-xl
      rounded-3xl
      shadow-2xl
      p-8
      w-full
      max-w-2xl
      "
    >
      {/* Header */}
      <div className="text-center mb-6">
        <p className="text-gray-500 font-bold">#{pokemon.id}</p>

        <h2
          className="
          text-4xl
          font-black
          capitalize
          text-gray-800
          "
        >
          {pokemon.name}
        </h2>
      </div>

      {/* Main Content */}
      <div
        className="
        grid
        md:grid-cols-2
        gap-8
        items-center
        "
      >
        {/* Image Section */}
        <div
          className="
          bg-gradient-to-br
          from-yellow-200
          to-orange-200
          rounded-3xl
          p-6
          "
        >
          <img
            src={pokemon.sprites.front_default}
            className="
            w-60
            mx-auto
            hover:scale-110
            transition
            "
          />
        </div>

        {/* Info Section */}
        <div>
          {/* Types */}
          <h3 className="font-bold text-lg mb-2">Type</h3>

          <div className="flex gap-2 mb-5">
            {pokemon.types.map(({ type }) => (
              <span
                key={type.name}
                className={`
                px-4 py-2
                rounded-full
                text-white
                font-bold
                capitalize
                ${typeColors[type.name] || "bg-gray-500"}
                `}
              >
                {type.name}
              </span>
            ))}
          </div>

          {/* Physical info */}
          <div
            className="
            grid
            grid-cols-2
            gap-3
            "
          >
            <div className="bg-gray-100 rounded-xl p-3">
              📏
              <p className="font-bold">{pokemon.height / 10} m</p>
            </div>

            <div className="bg-gray-100 rounded-xl p-3">
              ⚖️
              <p className="font-bold">{pokemon.weight / 10} kg</p>
            </div>
          </div>
        </div>
      </div>
      <div>
        <p className="text-gray-600 mt-4 italic">{pokemon.description}</p>
      </div>

      {/* Stats */}
      <div className="mt-8">
        <h3 className="font-bold text-xl mb-4">Battle Stats</h3>

        <div className="space-y-4">
          {pokemon.stats.map((stat) => (
            <div key={stat.stat.name}>
              <div className="flex justify-between capitalize">
                <span>{stat.stat.name}</span>

                <span>{stat.base_stat}</span>
              </div>

              <div
                className="
              bg-gray-200
              h-3
              rounded-full
            "
              >
                <div
                  className="
                bg-blue-500
                h-3
                rounded-full
                "
                  style={{
                    width: `${Math.min(stat.base_stat / 2, 100)}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PokemonCard;
