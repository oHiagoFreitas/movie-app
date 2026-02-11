const API_URL = "https://www.omdbapi.com/"; //URL API BASE

export async function searchMovies(query: string) {
  const res = await fetch(
    `${API_URL}?apikey=${import.meta.env.VITE_OMDB_API_KEY}&s=${encodeURIComponent(query)}` //requisição à api pelo nome
  );
  const data = await res.json();
  return data;
}

export async function getMovieById(id: string) {
  const res = await fetch(
    `${API_URL}?apikey=${import.meta.env.VITE_OMDB_API_KEY}&i=${id}&plot=full` //requisição à api pelo ID
  );
  const data = await res.json();
  return data;
}
