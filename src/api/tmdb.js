const BASE = 'https://api.themoviedb.org/3'
const TOKEN = import.meta.env.VITE_TMDB_BEARER?.trim()

const commonHeaders = {
  accept: 'application/json',
  Authorization: `Bearer ${TOKEN}`
}

export async function fetchPopular(page = 1, signal) {
  const url = `${BASE}/movie/popular?language=en-US&page=${page}`
  const res = await fetch(url, { headers: commonHeaders, signal })
  if (!res.ok) throw new Error(`TMDB error ${res.status}`)
  return res.json()
}
