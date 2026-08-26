function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="pokemon-search" className="sr-only">
        Buscar Pokémon
      </label>
      <input
        id="pokemon-search"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar por nombre..."
      />
    </div>
  )
}

export default SearchBar
