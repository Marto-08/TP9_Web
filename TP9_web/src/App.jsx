import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import ItemList from './components/ItemList'
import Favorites from './components/Favorites'
import { getPokemons } from './api'

const FAVORITES_STORAGE_KEY = 'pokemon-favorites'

function App() {
  const [pokemons, setPokemons] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) || '[]')
    if (Array.isArray(savedFavorites)) {
      setFavorites(savedFavorites)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    const fetchPokemons = async () => {
      setLoading(true)
      setError('')

      try {
        const pokemonData = await getPokemons()
        setPokemons(pokemonData)
      } catch {
        setError('No fue posible obtener la información.')
      } finally {
        setLoading(false)
      }
    }

    fetchPokemons()
  }, [])

  const filteredPokemons = pokemons.filter((pokemon) => {
    const pokemonName = pokemon.name.toLowerCase()
    return pokemonName.includes(searchTerm.toLowerCase())
  })

  const handleToggleFavorite = (pokemon) => {
    setFavorites((currentFavorites) => {
      const exists = currentFavorites.some((item) => item.id === pokemon.id)

      if (exists) {
        return currentFavorites.filter((item) => item.id !== pokemon.id)
      }

      return [...currentFavorites, pokemon]
    })
  }

  const isFavorite = (pokemonId) => favorites.some((item) => item.id === pokemonId)

  return (
    <BrowserRouter>
      <Header favoritesCount={favorites.length} />

      <main className="app-shell">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <SearchBar value={searchTerm} onChange={setSearchTerm} />

                {loading ? (
                  <p className="message">Cargando información...</p>
                ) : error ? (
                  <p className="message error">{error}</p>
                ) : filteredPokemons.length === 0 ? (
                  <p className="message">No encontramos resultados.</p>
                ) : (
                  <ItemList
                    pokemons={filteredPokemons}
                    isFavorite={isFavorite}
                    onToggleFavorite={handleToggleFavorite}
                  />
                )}
              </>
            }
          />

          <Route
            path="/favoritos"
            element={
              <Favorites
                favorites={favorites}
                isFavorite={isFavorite}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
