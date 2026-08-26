function ItemCard({ pokemon, isFavorite, onToggleFavorite }) {
  const { id, name, image, type, weight } = pokemon

  return (
    <article className="item-card" key={id}>
      <div className="card-image-wrap">
        <img src={image} alt={name} className="card-image" />
      </div>

      <div className="card-body">
        <h2>{name}</h2>
        <ul className="card-meta">
          <li>
            <span>Tipo:</span> {type}
          </li>
          <li>
            <span>Peso:</span> {weight} kg
          </li>
        </ul>

        <button type="button" onClick={() => onToggleFavorite(pokemon)}>
          {isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        </button>
      </div>
    </article>
  )
}

export default ItemCard
