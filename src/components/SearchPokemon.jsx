function SearchPokemon({ search, setSearch, searchPokemon }) {
  return (
    <div className="flex gap-3 mb-6">
      <input
        type="text"
        placeholder="Search Pokémon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
          flex-1
          px-4
          py-3
          rounded-xl
          border
          border-gray-300
          outline-none
          focus:ring-2
          focus:ring-yellow-400
          focus:border-yellow-400
          transition
        "
      />

      <button
        onClick={searchPokemon}
        className="
          bg-red-500
          text-white
          px-5
          rounded-xl
          font-bold
          hover:bg-red-600
          active:scale-95
          transition
          shadow-md
        "
      >
        Search
      </button>
    </div>
  );
}

export default SearchPokemon;
