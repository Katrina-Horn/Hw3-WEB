import React, { useEffect, useMemo, useRef, useState } from 'react'
import { fetchPopular } from './api/tmdb'
import SearchSortBar from './components/SearchSortBar'
import MovieCard from './components/MovieCard'
import Pagination from './components/Pagination'

export default function App() {
  const [page, setPage] = useState(1)
  const [maxPages, setMaxPages] = useState(1)
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('noVal')

  const abortRef = useRef(null)

  useEffect(() => {
    setLoading(true)
    setErr('')

    if (abortRef.current) abortRef.current.abort()
    const ctl = new AbortController()
    abortRef.current = ctl

    fetchPopular(page, ctl.signal)
      .then((data) => {
        setPage(data.page)
        setMaxPages(data.total_pages)
        setMovies(data.results || [])
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setErr(e.message || 'Failed to load')
      })
      .finally(() => setLoading(false))

    return () => ctl.abort()
  }, [page])

  const sorted = useMemo(() => {
    if (sort === 'noVal') return movies
    const copy = [...movies]
    copy.sort((a, b) => {
      if (sort === 'ratingDesc') return (b.vote_average ?? 0) - (a.vote_average ?? 0)
      if (sort === 'ratingAsc') return (a.vote_average ?? 0) - (b.vote_average ?? 0)
      if (sort === 'releaseDesc') return new Date(b.release_date || 0) - new Date(a.release_date || 0)
      if (sort === 'releaseAsc') return new Date(a.release_date || 0) - new Date(b.release_date || 0)
      return 0
    })
    return copy
  }, [movies, sort])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return sorted
    return sorted.filter((m) => (m.title || '').toLowerCase().includes(q))
  }, [sorted, search])

  return (
    <div>
      <div id="header">Movie Explorer</div>

      <SearchSortBar
        searchValue={search}
        onSearchChange={setSearch}
        sortValue={sort}
        onSortChange={setSort}
      />

      {err && <p style={{ textAlign: 'center', color: 'crimson' }}>{err}</p>}
      {loading && <p style={{ textAlign: 'center' }}>Loading…</p>}

      {!loading && !err && (
        <>
          <div id="movieList">
            {filtered.length === 0 ? (
              <p>No movies found.</p>
            ) : (
              filtered.map((m) => <MovieCard key={m.id} movie={m} />)
            )}
          </div>

          <Pagination
            page={page}
            totalPages={maxPages}
            onPrev={() => setPage((p) => Math.max(1, p - 1))}
            onNext={() => setPage((p) => Math.min(maxPages, p + 1))}
          />
        </>
      )}
    </div>
  )
}
