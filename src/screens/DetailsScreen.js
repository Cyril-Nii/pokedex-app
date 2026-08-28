import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import TypeBadge from '../components/TypeBadge';

export default function DetailsScreen({ route, navigation }) {
  const { id, name, image } = route.params;

  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then(res => res.json())
      .then(data => {
        setPokemon(data);
        setLoading(false);
      })
      .catch(err => {
        setError('Could not load details.');
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#1a73e8" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backLink}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const types  = pokemon.types.map(t => t.type.name);
  const height = (pokemon.height / 10).toFixed(1) + ' m';
  const weight = (pokemon.weight / 10).toFixed(1) + ' kg';

  return (
    <ScrollView style={styles.screen}>
      {/* Back button */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backBtnText}>← Back</Text>
      </TouchableOpacity>

      {/* Sprite */}
      <Image source={{ uri: image }} style={styles.sprite} resizeMode="contain" />

      {/* Dex number and name */}
      <Text style={styles.number}>#{String(id).padStart(3, '0')}</Text>
      <Text style={styles.name}>{name}</Text>

      {/* Types */}
      <View style={styles.typeRow}>
        {types.map(t => <TypeBadge key={t} type={t} />)}
      </View>

      {/* Info: Height and Weight */}
      <View style={styles.infoRow}>
        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Height</Text>
          <Text style={styles.infoValue}>{height}</Text>
        </View>
        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Weight</Text>
          <Text style={styles.infoValue}>{weight}</Text>
        </View>
      </View>

      {/* Base Stats */}
      <Text style={styles.sectionTitle}>Base Stats</Text>
      {pokemon.stats.map(s => (
        <View key={s.stat.name} style={styles.statRow}>
          <Text style={styles.statName}>{s.stat.name}</Text>
          <Text style={styles.statValue}>{s.base_stat}</Text>
          {/* Simple progress bar */}
          <View style={styles.barBg}>
            <View
              style={[
                styles.barFill,
                { width: `${Math.min((s.base_stat / 255) * 100, 100)}%` },
              ]}
            />
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
  },
  backLink: {
    color: '#1a73e8',
  },
  backBtn: {
    marginTop: 40,
    marginBottom: 10,
  },
  backBtnText: {
    color: '#1a73e8',
    fontSize: 16,
  },
  sprite: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginVertical: 10,
  },
  number: {
    textAlign: 'center',
    color: '#aaa',
    fontSize: 14,
  },
  name: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textTransform: 'capitalize',
    marginBottom: 10,
  },
  typeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#f0f4ff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  infoBox: {
    alignItems: 'center',
  },
  infoLabel: {
    color: '#999',
    fontSize: 12,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  statName: {
    width: 110,
    fontSize: 12,
    color: '#666',
    textTransform: 'capitalize',
  },
  statValue: {
    width: 30,
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'right',
  },
  barBg: {
    flex: 1,
    height: 8,
    backgroundColor: '#eee',
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: {
    height: 8,
    backgroundColor: '#1a73e8',
    borderRadius: 4,
  },
});
