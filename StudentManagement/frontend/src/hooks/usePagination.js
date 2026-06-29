cat > usePagination.js << 'EOF'
import { useMemo, useState } from "react";

/**
 * Generic pagination hook. Pairs with a totalPages number coming back
 * from an API response, but works standalone with a known total/limit too.
 */
export default function usePagination({ initialPage = 1, totalPages = 1 } = {}) {
  const [page, setPage] = useState(initialPage);

  const canGoNext = page < totalPages;
  const canGoPrev = page > 1;

  function nextPage() {
    if (canGoNext) setPage((p) => p + 1);
  }

  function prevPage() {
    if (canGoPrev) setPage((p) => p - 1);
  }

  function goToPage(target) {
    const clamped = Math.min(Math.max(1, target), totalPages || 1);
    setPage(clamped);
  }

  const pageNumbers = useMemo(() => {
    const pages = [];
    for (let i = 1; i <= totalPages; i += 1) pages.push(i);
    return pages;
  }, [totalPages]);

  return { page, setPage, nextPage, prevPage, goToPage, canGoNext, canGoPrev, pageNumbers };
}

