import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function PokemonCard({ name, image, number, onPress }) {
  const [favourite, setFavourite] = useState(false);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      {/* Left side: number and name */}
      <View style={styles.info}>
        <Text style={styles.number}>#{String(number).padStart(3, '0')}</Text>
        <Text style={styles.name}>{name}</Text>
      </View>

      {/* Right side: sprite image */}
      {image ? (
        <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
      ) : null}

      {/* Heart/Favourite button */}
      <TouchableOpacity
        style={styles.heart}
        onPress={() => setFavourite(!favourite)}
      >
        <Ionicons
          name={favourite ? 'heart' : 'heart-outline'}
          size={20}
          color={favourite ? 'red' : '#aaa'}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f4ff',
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 12,
  },
  info: {
    flex: 1,
  },
  number: {
    fontSize: 12,
    color: '#999',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textTransform: 'capitalize',
    marginTop: 2,
  },
  image: {
    width: 70,
    height: 70,
  },
  heart: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
});
