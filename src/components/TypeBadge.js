import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Simple pill that shows a Pokémon type (e.g. "fire", "water")
export default function TypeBadge({ type }) {
  return (
    <View style={styles.pill}>
      <Text style={styles.label}>{type}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    backgroundColor: '#1a73e8',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginRight: 6,
  },
  label: {
    color: '#fff',
    fontSize: 11,
    textTransform: 'capitalize',
  },
});
