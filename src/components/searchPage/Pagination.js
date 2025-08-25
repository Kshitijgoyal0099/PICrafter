import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const renderPageNumbers = () => {
    const pages = [];
    if (currentPage > 2)
      pages.push(
        <span key={1} className="pageNumber" onClick={() => onPageChange(1)}>
          1
        </span>
      );
    if (currentPage > 3) pages.push(<span key="dots1">...</span>);
    for (
      let i = Math.max(1, currentPage - 1);
      i <= Math.min(totalPages, currentPage + 1);
      i++
    ) {
      pages.push(
        <span
          key={i}
          onClick={() => onPageChange(i)}
          className={`pageNum ${currentPage === i ? "activePage" : ""}`}
        >
          {i}
        </span>
      );
    }

    if (currentPage < totalPages - 2) pages.push(<span key="dots2">...</span>);
    if (currentPage < totalPages - 1)
      pages.push(
        <span
          key={totalPages}
          className="pageNum"
          onClick={() => onPageChange(totalPages)}
        >
          {totalPages}
        </span>
      );
    return pages;
  };

  return (
    <div className="imagePageToggle">
      <button
        onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
        disabled={currentPage === 1}
      >
        ← Prev
      </button>
      <div className="pageNumbers">{renderPageNumbers()}</div>
      <button
        onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
        disabled={currentPage === totalPages}
      >
        Next →
      </button>
    </div>
  );
};

export default Pagination;
