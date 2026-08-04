import React, { createContext, useCallback, useContext, useState } from "react";
import { useDebounce } from "../hooks/useDebounce.jsx";

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 500,
    totalPages: 1,
  });
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const debouncedSearch = useDebounce(search, 300);
  const fetchItems = useCallback(
    async (signal) => {
      setIsLoading(true);
      try {
        const res = await fetch(
          `http://localhost:4001/api/items?page=${pagination.page}&limit=${pagination.limit}&q=${debouncedSearch}`,
          {
            signal,
          },
        );
        const json = await res.json();
        setItems(json.items);
        setPagination((prev) => ({
          ...prev,
          page: json.page,
          limit: json.limit,
          totalPages: json.totalPages,
        }));
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [pagination.page, pagination.limit, debouncedSearch],
  );

  return (
    <DataContext.Provider
      value={{
        items,
        fetchItems,
        pagination,
        setPagination,
        search,
        setSearch,
        isLoading,
        debouncedSearch,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
