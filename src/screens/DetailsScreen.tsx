import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, StatusBar, TouchableOpacity } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootStackParamList } from '../navigation/types';
import { RootState, AppDispatch } from '../store/store';
import { toggleFavorite } from '../store/slices/characterSlice';

type DetailsScreenRouteProp = RouteProp<RootStackParamList, 'Details'>;

const DetailsScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const route = useRoute<DetailsScreenRouteProp>();
  const { character } = route.params;
  
  const { favorites = [] } = useSelector((state: RootState) => state.characters);
  const isFavorite = favorites.some(fav => fav.id === character.id);

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(character));
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Image source={{ uri: character.image }} style={styles.image} />
      
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.name}>{character.name}</Text>
          <TouchableOpacity 
            style={[styles.favoriteButton, isFavorite && styles.favoriteActive]} 
            onPress={handleToggleFavorite}
          >
            <Icon name={isFavorite ? 'heart' : 'heart-outline'} size={24} color="#ff4444" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.section}>
          <View style={[styles.statusIndicator, { backgroundColor: character.status === 'Alive' ? '#55cc44' : character.status === 'Dead' ? '#d63d2e' : '#9e9e9e' }]} />
          <Text style={styles.statusText}>{character.status} - {character.species}</Text>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoBox}>
            <Text style={styles.label}>Gender</Text>
            <Text style={styles.value}>{character.gender}</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.label}>Origin</Text>
            <Text style={styles.value}>{character.origin.name}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoBox}>
            <Text style={styles.label}>Location</Text>
            <Text style={styles.value}>{character.location.name}</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.label}>Episodes</Text>
            <Text style={styles.value}>{character.episode.length}</Text>
          </View>
        </View>

        <View style={styles.sectionSplitter} />
        
        <Text style={styles.sectionTitle}>Details</Text>
        <Text style={styles.detailText}>
          {character.name} is a {character.species.toLowerCase()} {character.gender.toLowerCase()} from {character.origin.name}. 
          Currently located at {character.location.name}.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#202329',
  },
  image: {
    width: '100%',
    height: 400,
  },
  content: {
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
    marginRight: 10,
  },
  favoriteButton: {
    padding: 10,
    borderRadius: 50,
    backgroundColor: '#3c3e44',
  },
  favoriteActive: {
    backgroundColor: '#55585e',
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  statusText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '500',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  infoBox: {
    flex: 1,
    backgroundColor: '#3c3e44',
    padding: 15,
    borderRadius: 8,
    marginHorizontal: 5,
  },
  label: {
    color: '#9e9e9e',
    fontSize: 12,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  value: {
    color: '#f5f5f5',
    fontSize: 16,
    fontWeight: 'bold',
  },
  sectionSplitter: {
    height: 1,
    backgroundColor: '#3c3e44',
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  detailText: {
    color: '#d6d6d6',
    fontSize: 16,
    lineHeight: 24,
  },
});

export default DetailsScreen;
