import characterReducer, {
  setCharacters,
  addCharacters,
  toggleFavorite,
  setSearchQuery,
  resetCharacters,
} from '../src/store/slices/characterSlice';
import { CharacterState } from '../src/types';

const initialState: CharacterState = {
  characters: [],
  favorites: [],
  searchQuery: '',
  page: 1,
  hasMore: true,
  status: 'idle',
};

const mockCharacter = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Earth', url: '' },
  image: '',
  episode: [],
  url: '',
  created: '',
};

describe('characterSlice', () => {
  it('should handle initial state', () => {
    expect(characterReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle setCharacters', () => {
    const characters = [mockCharacter];
    const actual = characterReducer(initialState, setCharacters(characters));
    expect(actual.characters).toEqual(characters);
  });

  it('should handle addCharacters and avoid duplicates', () => {
    const stateWithOne = { ...initialState, characters: [mockCharacter] };
    const newCharacters = [mockCharacter, { ...mockCharacter, id: 2, name: 'Morty Smith' }];
    const actual = characterReducer(stateWithOne, addCharacters(newCharacters));
    expect(actual.characters.length).toBe(2);
    expect(actual.characters[1].id).toBe(2);
  });

  it('should handle toggleFavorite', () => {
    // Add to favorites
    let actual = characterReducer(initialState, toggleFavorite(mockCharacter));
    expect(actual.favorites).toContainEqual(mockCharacter);

    // Remove from favorites
    actual = characterReducer(actual, toggleFavorite(mockCharacter));
    expect(actual.favorites).not.toContainEqual(mockCharacter);
  });

  it('should handle setSearchQuery and reset state', () => {
    const stateWithData = { 
      ...initialState, 
      characters: [mockCharacter],
      page: 5,
      hasMore: false 
    };
    const actual = characterReducer(stateWithData, setSearchQuery('Morty'));
    expect(actual.searchQuery).toBe('Morty');
    expect(actual.characters).toEqual([]);
    expect(actual.page).toBe(1);
    expect(actual.hasMore).toBe(true);
  });

  it('should handle resetCharacters', () => {
    const stateWithData = { ...initialState, characters: [mockCharacter], page: 2 };
    const actual = characterReducer(stateWithData, resetCharacters());
    expect(actual.characters).toEqual([]);
    expect(actual.page).toBe(1);
  });
});
