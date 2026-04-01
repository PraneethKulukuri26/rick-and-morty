import React from 'react';
import { FlatList, View, StyleSheet, StatusBar } from 'react-native';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { RootState } from '../store/store';
import { RootStackParamList } from '../navigation/types';
import CharacterCard from '../components/CharacterCard';
import EmptyState from '../components/EmptyState';

type FavoritesScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Favorites'>;

const FavoritesScreen = () => {
  const navigation = useNavigation<FavoritesScreenNavigationProp>();
  const { favorites = [] } = useSelector((state: RootState) => state.characters);

  const renderItem = React.useCallback(({ item }: { item: any }) => (
    <CharacterCard 
      character={item} 
      isFavorite={true}
      onPress={(char) => navigation.navigate('Details', { character: char })} 
    />
  ), [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<EmptyState message="No favorite characters added yet." />}
        contentContainerStyle={styles.listContent}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={21}
        removeClippedSubviews={false}
        getItemLayout={(data, index) => (
          {length: 170, offset: 170 * index, index}
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#202329',
  },
  listContent: {
    paddingBottom: 20,
    flexGrow: 1,
  },
});

export default FavoritesScreen;
