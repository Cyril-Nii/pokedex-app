import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Pokédex App</Text>
      <Text style={styles.subtitle}>A simple app for Pokemon</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Version</Text>
        <Text style={styles.value}>1.0.0</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Data Source</Text>
        <Text style={styles.value}>PokéAPI (pokeapi.co)</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Built By</Text>
        <Text style={styles.value}>Cyril Nii Teiko Tagoe - 22241994</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a73e8',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#f0f4ff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    color: '#999',
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4,
  },
  footer: {
    textAlign: 'center',
    color: '#aaa',
    fontSize: 12,
    marginTop: 30,
  },
});
