import axios from "axios";
import type { Movie } from "../types/movie";

export const fetchMovies = async (query: string) => {
  try {
    const response = await axios.get(
      "https://api.themoviedb.org/3/search/movie",
      {
        params: { query: query },
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
        },
      }
    );
    return response.data.results as Movie[];
  } catch (error) {
    console.log(error);
  }
};
