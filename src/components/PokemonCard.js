import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function PokemonCard({ pokemon, isFavorite, onToggleFavorite }) {
  const { id, name, image, type, weight } = pokemon;

  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />

      <View style={styles.content}>
        <Text style={styles.name}>#{id} {name}</Text>

        <Text style={styles.meta}>Tipo: {type}</Text>
        <Text style={styles.meta}>Peso: {weight} kg</Text>

        <Pressable
          onPress={() => onToggleFavorite(pokemon)}
          style={[styles.button, isFavorite ? styles.removeButton : styles.addButton]}
        >
          <Text style={styles.buttonText}>{isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: '100%',
    height: 170,
    backgroundColor: '#f3f4f6',
  },
  content: {
    padding: 14,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    color: '#111827',
  },
  meta: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  button: {
    borderRadius: 10,
    marginTop: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#2563eb',
  },
  removeButton: {
    backgroundColor: '#ef4444',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
});
