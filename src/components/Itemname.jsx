import { useState } from "react";
import { data } from "./data";
import { Link } from "react-router-dom";

export default function Itemlist() {
  const [search, setSearch] = useState("");

  const filteredItems = data.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "15px", color: "#2c3e50" }}>Items</h2>

      <input
        type="text"
        placeholder="Search items"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          marginBottom: "20px",
          padding: "10px",
          width: "100%",
          maxWidth: "400px",
          fontSize: "14px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredItems.map((i) => (
          <div
            key={i.id}
            style={{
              backgroundColor: "#f9f9f9",
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <h3 style={{ margin: "0 0 10px", color: "#27ae60" }}>{i.name}</h3>
            <p style={{ margin: "0 0 8px", color: "#555" }}>{i.description}</p>
            <p style={{ fontWeight: "bold", color: "#e74c3c" }}>
              ₹ {i.pricePerKg}
            </p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "30px", textAlign: "center" }}>
        <Link to="/bill">
          <button
            style={{
              padding: "12px 25px",
              backgroundColor: "green",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
            }}
          >
            Calculate Bill
          </button>
        </Link>
      </div>
    </div>
  );
}
