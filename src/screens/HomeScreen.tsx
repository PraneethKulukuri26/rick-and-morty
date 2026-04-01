import React, { useEffect, useCallback } from 'react';
import { FlatList, View, StyleSheet, StatusBar, RefreshControl } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { RootState, AppDispatch } from '../store/store';
import { 
  setCharacters, 
  addCharacters, 
  setSearchQuery, 
  setPage, 
  setHasMore, 
  setStatus 
} from '../store/slices/characterSlice';
import { fetchCharacters } from '../api/client';
import { RootStackParamList } from '../navigation/types';
import { useDebounce } from '../hooks/useDebounce';

import CharacterCard from '../components/CharacterCard';
import SearchBar from '../components/SearchBar';
import LoadingIndicator from '../components/LoadingIndicator';
import EmptyState from '../components/EmptyState';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation<HomeScreenNavigationProp>();
  
  const { characters, favorites = [], searchQuery, page, hasMore, status } = useSelector(
    (state: RootState) => state.characters
  );

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const [isRefreshing, setIsRefreshing] = React.useState(false);

  const loadData = useCallback(async (pageNum: number, query: string, isRefresh: boolean = false) => {
    if (status === 'loading' && !isRefresh) return;
    
    dispatch(setStatus('loading'));
    try {
      const data = await fetchCharacters(pageNum, query);
      if (isRefresh || pageNum === 1) {
        dispatch(setCharacters(data.results));
      } else {
        dispatch(addCharacters(data.results));
      }
      dispatch(setHasMore(!!data.info.next));
    } catch (error) {
      dispatch(setStatus('failed'));
    } finally {
      dispatch(setStatus('idle'));
    }
  }, [dispatch, status]);

  // Handle Initial Load and Search
  useEffect(() => {
    loadData(1, debouncedSearchQuery, true);
    dispatch(setPage(1));
  }, [debouncedSearchQuery]);

  const handleLoadMore = () => {
    if (hasMore && status !== 'loading') {
      const nextPage = page + 1;
      dispatch(setPage(nextPage));
      loadData(nextPage, searchQuery);
    }
  };

  const handleSearch = (text: string) => {
    dispatch(setSearchQuery(text));
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadData(1, searchQuery, true);
    dispatch(setPage(1));
    setIsRefreshing(false);
  };

  const favoriteIds = React.useMemo(() => new Set(favorites.map(f => f.id)), [favorites]);

  const renderItem = useCallback(({ item }: { item: any }) => (
    <CharacterCard 
      character={item} 
      isFavorite={favoriteIds.has(item.id)}
      onPress={(char) => navigation.navigate('Details', { character: char })} 
    />
  ), [favoriteIds, navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SearchBar value={searchQuery} onChangeText={handleSearch} />
      
      <FlatList
        data={characters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={status === 'loading' && page > 1 ? <LoadingIndicator /> : null}
        ListEmptyComponent={status === 'idle' ? <EmptyState /> : status === 'loading' && page === 1 ? <LoadingIndicator /> : null}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor="#00ff00"
          />
        }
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
  },
});

export default HomeScreen;
