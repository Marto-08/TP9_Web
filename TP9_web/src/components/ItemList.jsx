import ItemCard from './ItemCard'

function ItemList({ pokemons, isFavorite, onToggleFavorite }) {
  return (
    <section className="item-list">
      {pokemons.map((pokemon) => (
        <ItemCard
          key={pokemon.id}
          pokemon={pokemon}
          isFavorite={isFavorite(pokemon.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  )
}

export default ItemList
