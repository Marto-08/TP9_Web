import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { getPokemons } from './src/api';
import FavoritesScreen from './src/screens/FavoritesScreen';
import HomeScreen from './src/screens/HomeScreen';

const Stack = createNativeStackNavigator();
const FAVORITES_STORAGE_KEY = 'pokemon-favorites';

export default function App() {
  const [pokemons, setPokemons] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const savedFavorites = await AsyncStorage.getItem(FAVORITES_STORAGE_KEY);

        if (!savedFavorites) {
          return;
        }

        const parsedFavorites = JSON.parse(savedFavorites);
        if (Array.isArray(parsedFavorites)) {
          setFavorites(parsedFavorites);
        }
      } catch {
        console.warn('No se pudieron recuperar los favoritos.');
      }
    };

    loadFavorites();
  }, []);

  useEffect(() => {
    const saveFavorites = async () => {
      try {
        await AsyncStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
      } catch {
        console.warn('No se pudieron guardar los favoritos.');
      }
    };

    saveFavorites();
  }, [favorites]);

  useEffect(() => {
    const fetchPokemons = async () => {
      setLoading(true);
      setError('');

      try {
        const pokemonData = await getPokemons();
        setPokemons(pokemonData);
      } catch {
        setError('No fue posible obtener la información.');
      } finally {
        setLoading(false);
      }
    };

    fetchPokemons();
  }, []);

  const handleToggleFavorite = (pokemon) => {
    setFavorites((currentFavorites) => {
      const exists = currentFavorites.some((item) => item.id === pokemon.id);

      if (exists) {
        return currentFavorites.filter((item) => item.id !== pokemon.id);
      }

      return [...currentFavorites, pokemon];
    });
  };

  const isFavorite = (pokemonId) => favorites.some((item) => item.id === pokemonId);

  return (
    <NavigationContainer>
      <StatusBar style="dark" />

      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1f2937' },
          headerTintColor: '#ffffff',
          contentStyle: { backgroundColor: '#eef2ff' },
        }}
      >
        <Stack.Screen name="Home" options={{ title: 'Pokédex' }}>
          {(props) => (
            <HomeScreen
              {...props}
              pokemons={pokemons}
              favorites={favorites}
              loading={loading}
              error={error}
              isFavorite={isFavorite}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Favorites" options={{ title: 'Favoritos' }}>
          {(props) => (
            <FavoritesScreen
              {...props}
              favorites={favorites}
              isFavorite={isFavorite}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
