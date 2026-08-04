import React, { useEffect, useState } from "react";
import { useData } from "../state/DataContext";
import { Link } from "react-router-dom";
import { useDebounce } from "../hooks/useDebounce.jsx";
import { List } from "react-window";
import { ItemRow } from "../components/ItemRow.jsx";
import { PostModal } from "../components/PostModal.jsx";
import { Button } from "../components/Button.jsx";
function Items() {
  const {
    items,
    fetchItems,
    pagination,
    setPagination,
    search,
    setSearch,
    debouncedSearch,
    isLoading,
  } = useData();

  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [refetchItems, setRefetchItems] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    // Intentional bug: setState called after component unmount if request is slow
    fetchItems(controller.signal);

    // Clean‑up to avoid memory leak (candidate should implement)
    return () => {
      console.log("Cleaning up...");
      controller.abort();
    };
  }, [fetchItems, refetchItems]);
  if (isLoading) return <p>Loading...</p>;
  if (!items.length && !isLoading)
    return (
      <div className="flex flex-col gap-4 p-4 justify-around items-center ">
        <p>No items found</p>
        <Button onClick={() => setSearch("")}>Reload</Button>
      </div>
    );

  return (
    <div className="flex flex-col gap-4 p-4 ">
      <div className="flex gap-4">
        <input
          className="border p-2 rounded-2xl "
          placeholder="Search..."
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />
        <select
          className="border p-2 rounded-2xl w-15 text-center cursor-pointer "
          value={pagination.limit}
          onChange={(e) => {
            setPagination((prev) => ({
              ...prev,
              limit: Number(e.target.value),
              page: 1,
            }));
          }}
        >
          <option value={20}>20</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
          <option value={500}>500</option>
        </select>{" "}
        <Button className="ml-auto" onClick={() => setIsPostModalOpen(true)}>
          Create Item
        </Button>
      </div>

      <List
        rowCount={items.length}
        rowHeight={40}
        rowComponent={ItemRow}
        rowProps={{ items }}
        style={{ height: 600, width: "100%" }}
      />
      <div className="flex gap-4 items-center w-full justify-between">
        <Button
          onClick={() => {
            setPagination((prev) => ({ ...prev, page: prev.page - 1 }));
          }}
          disabled={pagination.page === 1}
        >
          Previous
        </Button>
        <span> Page {pagination.page} </span>
        <Button
          onClick={() => {
            setPagination((prev) => ({ ...prev, page: prev.page + 1 }));
          }}
          disabled={pagination.page === pagination.totalPages}
        >
          Next
        </Button>
      </div>
      <PostModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        setRefetchItems={setRefetchItems}
      />
    </div>
  );
}

export default Items;
