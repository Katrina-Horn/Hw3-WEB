import React from 'react'

export default function Pagination({ page, totalPages, onPrev, onNext }) {
  const atFirst = page <= 1
  const atLast = page >= totalPages

  return (
    <>
      <div id="pageText">Page {page} of {totalPages || 1}</div>
      <div id="pageSelect">
        <button id="lastPage" onClick={onPrev} disabled={atFirst}>Previous</button>
        <button id="nextPage" onClick={onNext} disabled={atLast}>Next</button>
      </div>
    </>
  )
}
