// Props: page (current, starts at 1), totalPages, onChange(newPage)
function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  // Show a window of up to 5 page numbers around the current page
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => start + i);

  return (
    <div className="pagination">
      <button className="btn btn-outline btn-sm" disabled={page === 1} onClick={() => onChange(page - 1)}>Previous</button>
      {pages.map((p) => (
        <button key={p} className={`btn btn-sm ${p === page ? 'btn-primary' : 'btn-outline'}`} onClick={() => onChange(p)}>{p}</button>
      ))}
      <button className="btn btn-outline btn-sm" disabled={page === totalPages} onClick={() => onChange(page + 1)}>Next</button>
    </div>
  );
}

export default Pagination;
