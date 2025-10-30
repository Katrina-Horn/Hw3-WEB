import React from 'react'

export default function MovieCard({ movie }) {
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image'

  return (
    <div className="movie">
      <img src={poster} alt={movie.title} />
      <h2>{movie.title}</h2>
      <p><strong>Release Date:</strong> {movie.release_date || '—'}</p>
      <p><strong>Rating:</strong> {movie.vote_average ?? '—'}</p>
    </div>
  )
}
