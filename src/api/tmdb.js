const BASE_URL = "https://api.themoviedb.org/3";

const options = {
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
};

export async function searchMovies(query) {
  const res = await fetch(
    `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&language=ja-JP`,
    options,
  );

  if (!res.ok) {
    throw new Error("検索に失敗しました");
  }

  const data = await res.json();
  return data.results;
}

export async function getMovieDetails(id, lang) {
  const res = await fetch(`${BASE_URL}/movie/${id}?language=${lang}`, options);

  if (!res.ok) throw new Error("取得に失敗しました");

  return await res.json();
}
