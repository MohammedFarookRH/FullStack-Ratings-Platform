import React, { useEffect, useState } from "react";
import { StoreAPI } from "../api";
import "../styles/stores.css";


interface Store {
  id: number;
  name: string;
  address: string;
  avgRating: number | null;
  userRating?: number;
}

export default function UserStores() {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStores() {
      try {
        const data = await StoreAPI.list();
        setStores(data);
      } catch (err) {
        console.error(" Failed to fetch stores:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchStores();
  }, []);

  async function handleRate(storeId: number, rating: number) {
    try {
      await StoreAPI.rate(storeId, rating);
      alert(` You rated store ${storeId} with ${rating}`);
      setStores((prev) =>
        prev.map((s) =>
          s.id === storeId ? { ...s, userRating: rating } : s
        )
      );
    } catch (err) {
      console.error(" Rating failed:", err);
      alert("Rating failed. Try again.");
    }
  }

  if (loading) return <p>Loading stores...</p>;

  return (
    <div className="stores-page">
      <h2>Available Stores</h2>
      {stores.length === 0 && <p>No stores found.</p>}

      {stores.map((store) => (
        <div key={store.id} className="store-card">
          <h3>{store.name}</h3>
          <p>{store.address}</p>
          <p>Overall Rating: {store.avgRating || "No ratings yet"}</p>

          <label>
            {store.userRating
              ? `Update Your Rating (current: ${store.userRating})`
              : "Submit Your Rating"}
          </label>
          <select
            value={store.userRating || ""}
            onChange={(e) => handleRate(store.id, Number(e.target.value))}
          >
            <option value="">-- Select Rating --</option>
            {[1, 2, 3, 4, 5].map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
}
