import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import PokemonCard from '../components/PokemonCard';
import SearchBar from '../components/SearchBar';

export default function HomeScreen({
  pokemons,
  favorites,
  loading,
  error,
  isFavorite,
  onToggleFavorite,
  navigation,
}) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Pokédex</Text>

        <Pressable
          style={styles.headerButton}
          onPress={() => navigation.navigate('Favorites')}
        >
          <Text style={styles.headerButtonText}>Favoritos ({favorites.length})</Text>
        </Pressable>
      </View>

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      {loading ? (
        <Text style={styles.message}>Cargando información...</Text>
      ) : error ? (
        <Text style={[styles.message, styles.error]}>{error}</Text>
      ) : filteredPokemons.length === 0 ? (
        <Text style={styles.message}>No encontramos resultados.</Text>
      ) : (
        <FlatList
          data={filteredPokemons}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <PokemonCard
              pokemon={item}
              isFavorite={isFavorite(item.id)}
              onToggleFavorite={onToggleFavorite}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2ff',
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
  },
  headerButton: {
    backgroundColor: '#111827',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  headerButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  message: {
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#374151',
    marginTop: 8,
  },
  error: {
    color: '#b91c1c',
  },
});
