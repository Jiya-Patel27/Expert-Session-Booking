import { useEffect, useMemo, useState } from "react";
import { getExperts } from "../services/api";

function normalizeExpertsResponse(response) {
  const experts = response?.experts || response?.data || [];
  const pagination = response?.pagination || {};

  return {
    experts,
    totalPages: Number(pagination.totalPages || response?.totalPages || 1),
    totalItems: Number(pagination.totalItems || response?.total || experts.length || 0)
  };
}

export function useExperts() {
  const [experts, setExperts] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(6);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("");
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [search]);

  useEffect(() => {
    async function loadExperts() {
      try {
        setLoading(true);
        setError("");

        const response = await getExperts({
          page,
          limit,
          search: debouncedSearch,
          category
        });
        const normalized = normalizeExpertsResponse(response);

        setExperts(normalized.experts);
        setTotalPages(normalized.totalPages);
        setTotalItems(normalized.totalItems);
      } catch (fetchError) {
        setError(fetchError.message || "Unable to fetch experts.");
      } finally {
        setLoading(false);
      }
    }

    loadExperts();
  }, [page, limit, debouncedSearch, category]);

  const categories = useMemo(
    () => Array.from(new Set(experts.map((expert) => expert.category).filter(Boolean))),
    [experts]
  );

  return {
    experts,
    page,
    setPage,
    search,
    setSearch,
    category,
    setCategory,
    categories,
    totalPages,
    totalItems,
    loading,
    error
  };
}
