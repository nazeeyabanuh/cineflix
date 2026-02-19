import axios from 'axios';

const BASE_URL = 'https://www.omdbapi.com/';
const API_KEY = '4176c0cb';

const apiClient = axios.create({
  baseURL: BASE_URL,
  params: {
    apikey: API_KEY,
  },
});

export interface OmdbMovie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
}

export interface OmdbMovieDetail extends OmdbMovie {
  Plot: string;
  Director: string;
  Actors: string;
  Genre: string;
  Runtime: string;
  imdbRating: string;
  Language: string;
  Country: string;
  Awards: string;
  Released: string;
  Writer: string;
  Rated: string;
}

export interface SearchResponse {
  Search: OmdbMovie[];
  totalResults: string;
  Response: string;
}

export const searchMovies = async (query: string, page = 1): Promise<SearchResponse> => {
  const { data } = await apiClient.get('', {
    params: { s: query, page },
  });
  return data;
};

export const searchByType = async (query: string, type: string, page = 1): Promise<SearchResponse> => {
  const { data } = await apiClient.get('', {
    params: { s: query, type, page },
  });
  return data;
};

export const getMovieById = async (id: string): Promise<OmdbMovieDetail> => {
  const { data } = await apiClient.get('', {
    params: { i: id, plot: 'full' },
  });
  return data;
};
