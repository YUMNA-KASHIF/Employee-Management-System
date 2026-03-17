import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ pagination, onPageChange }) => {
  const { page, pages, total, limit } = pagination;
  if (pages <= 1) return null;

  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div className="pagination">
      <span className="pagination-info">
        Showing {start}–{end} of {total} employees
      </span>
      <div className="pagination-controls">
        <button className="page-btn" disabled={page === 1} onClick={() => onPageChange(page - 1)}>
          <ChevronLeft size={16} />
        </button>
        {[...Array(pages)].map((_, i) => {
          const p = i + 1;
          if (p === 1 || p === pages || (p >= page - 1 && p <= page + 1)) {
            return (
              <button
                key={p}
                className={`page-btn ${p === page ? 'active' : ''}`}
                onClick={() => onPageChange(p)}
              >
                {p}
              </button>
            );
          }
          if (p === page - 2 || p === page + 2) return <span key={p} className="page-ellipsis">…</span>;
          return null;
        })}
        <button className="page-btn" disabled={page === pages} onClick={() => onPageChange(page + 1)}>
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
