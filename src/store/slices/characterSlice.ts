import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Character, CharacterState } from '../../types';

const initialState: CharacterState = {
  characters: [],
  favorites: [],
  searchQuery: '',
  page: 1,
  hasMore: true,
  status: 'idle',
};

const characterSlice = createSlice({
  name: 'characters',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<Character>) => {
      if (!state.favorites) {
        state.favorites = [];
      }
      const index = state.favorites.findIndex(char => char.id === action.payload.id);
      if (index >= 0) {
        state.favorites.splice(index, 1);
      } else {
        state.favorites.push(action.payload);
      }
    },
    setCharacters: (state, action: PayloadAction<Character[]>) => {
      const existingIds = new Set();
      state.characters = action.payload.filter(char => {
        if (existingIds.has(char.id)) return false;
        existingIds.add(char.id);
        return true;
      });
    },
    addCharacters: (state, action: PayloadAction<Character[]>) => {
      const existingIds = new Set(state.characters.map(char => char.id));
      const uniqueNewCharacters = action.payload.filter(char => !existingIds.has(char.id));
      state.characters = [...state.characters, ...uniqueNewCharacters];
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.characters = []; // Reset list on search
      state.page = 1;
      state.hasMore = true;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setHasMore: (state, action: PayloadAction<boolean>) => {
      state.hasMore = action.payload;
    },
    setStatus: (state, action: PayloadAction<'idle' | 'loading' | 'failed'>) => {
      state.status = action.payload;
    },
    resetCharacters: (state) => {
      state.characters = [];
      state.page = 1;
      state.hasMore = true;
      state.status = 'idle';
    },
  },
});

export const {
  toggleFavorite,
  setCharacters,
  addCharacters,
  setSearchQuery,
  setPage,
  setHasMore,
  setStatus,
  resetCharacters,
} = characterSlice.actions;

export default characterSlice.reducer;
