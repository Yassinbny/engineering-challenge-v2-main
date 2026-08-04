import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../components/Button.jsx";

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/items/" + id)
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then(setItem)
      .catch(() => navigate("/"));
  }, [id, navigate]);

  if (!item) return <p className="p-4 text-center">Loading...</p>;

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-4 p-4">
      <Button onClick={() => navigate("/")}>Back</Button>

      <div className="rounded-2xl border bg-gray-100 p-6 shadow-sm">
        <h2 className="mb-4 text-2xl font-bold">{item.name}</h2>
        <div className="flex flex-col gap-2">
          <p>
            <strong>Category:</strong> {item.category}
          </p>
          <p>
            <strong>Price:</strong> ${item.price}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ItemDetail;
