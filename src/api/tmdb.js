export async function searchMovies(query) {
  const params = new URLSearchParams({
    path: "/search/movie",
    query: query,
    language: "ja-JP",
  });

  const res = await fetch(`/api/tmdb?${params}`);

  return res.json();
}

export async function getMovieDetails(id, language) {
  const params = new URLSearchParams({
    path: `/movie/${id}`,
    language: language,
  });

  const res = await fetch(`/api/tmdb?${params}`);

  return res.json();
}
