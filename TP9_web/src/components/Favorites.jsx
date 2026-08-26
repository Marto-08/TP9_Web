import ItemList from './ItemList'

function Favorites({ favorites, isFavorite, onToggleFavorite }) {
  return (
    <section className="favorites-section">
      <h2>Favoritos</h2>

      {favorites.length === 0 ? (
        <p className="empty-state">Todavía no agregaste ningún Pokémon a favoritos.</p>
      ) : (
        <ItemList pokemons={favorites} isFavorite={isFavorite} onToggleFavorite={onToggleFavorite} />
      )}
    </section>
  )
}

export default Favorites
