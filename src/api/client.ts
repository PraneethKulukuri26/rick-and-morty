import axios from 'axios';

const BASE_URL = 'https://rickandmortyapi.com/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const fetchCharacters = async (page: number = 1, name: string = '') => {
  try {
    const response = await apiClient.get('/character', {
      params: {
        page,
        name,
      },
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      // 404 means no characters found for search term, handle gracefully
      return { results: [], info: { next: null } };
    }
    throw error;
  }
};
