import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Character } from '../types';

interface CharacterCardProps {
  character: Character;
  onPress: (character: Character) => void;
  isFavorite?: boolean;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character, onPress, isFavorite }) => {
  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => onPress(character)}
      activeOpacity={0.7}
    >
      <Image source={{ uri: character.image }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.name} numberOfLines={1}>{character.name}</Text>
          {isFavorite && <Icon name="heart" size={18} color="#ff4444" />}
        </View>
        <View style={styles.statusRow}>
          <View style={[styles.statusIndicator, { backgroundColor: character.status === 'Alive' ? '#55cc44' : character.status === 'Dead' ? '#d63d2e' : '#9e9e9e' }]} />
          <Text style={styles.statusText}>{character.status} - {character.species}</Text>
        </View>
        <Text style={styles.label}>Last known location:</Text>
        <Text style={styles.value} numberOfLines={1}>{character.location.name}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#3c3e44',
    borderRadius: 10,
    marginVertical: 10,
    marginHorizontal: 15,
    flexDirection: 'row',
    overflow: 'hidden',
    height: 150,
  },
  image: {
    width: 150,
    height: 150,
  },
  content: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  statusText: {
    color: '#fff',
    fontSize: 14,
  },
  label: {
    color: '#9e9e9e',
    fontSize: 12,
  },
  value: {
    color: '#f5f5f5',
    fontSize: 14,
    marginTop: 2,
  },
});

export default React.memo(CharacterCard);
