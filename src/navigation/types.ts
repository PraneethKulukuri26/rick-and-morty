import { Character } from '../types';

export type RootStackParamList = {
  Home: undefined;
  Details: { character: Character };
  Favorites: undefined;
  Profile: undefined;
};
