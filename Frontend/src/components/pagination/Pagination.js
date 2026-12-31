import { useState } from "react";
import './pagination.css'

// Current page with one neighbour on each side, clipped to 1..total
function getPages(current, total) {
    const start = Math.max(1, current - 1);
    const end = Math.min(total, current + 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}


export function Pagination({ currentPage, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;

    return (
        <nav className="pager" aria-label="Pagination">
            <ul>
                <li>
                    <button type="button" disabled={currentPage <= 1} onClick={() => onPageChange(currentPage - 1)}>
                        Previous
                    </button>
                </li>
                {getPages(currentPage, totalPages).map((page) => (
                    <li key={page}>
                        <button
                            type="button"
                            aria-label={`Page ${page}`}
                            aria-current={page === currentPage ? "page" : undefined}
                            onClick={() => onPageChange(page)}
                        >
                            {page}
                        </button>
                    </li>
                ))}
                <li>
                    <button type="button" disabled={currentPage >= totalPages} onClick={() => onPageChange(currentPage + 1)}>
                        Next
                    </button>
                </li>
            </ul>
        </nav>
    );
}