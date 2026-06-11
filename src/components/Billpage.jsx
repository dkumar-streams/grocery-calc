import { useState } from "react";
import { data } from "./data";
import Select from "react-select";
import { Link } from "react-router-dom";

export default function BillPage() {
  const [selectedItems, setSelectedItems] = useState([]);

  const addItem = () => {
    setSelectedItems([
      ...selectedItems,
      {
        id: Date.now(),
        name: "",
        description: "",
        type: "",
        pricePerKg: 0,
        pricePerLitre: 0,
        pricePerPiece: 0,
        unit: "",
        quantity: 0,
        directPrice: 0,
      },
    ]);
  };

  const handleSelectChange = (index, itemName) => {
    const item = data.find((d) => d.name === itemName);
    const updatedItems = [...selectedItems];

    let defaultUnit = "kg";
    if (item.type === "volume") defaultUnit = "litre";
    if (item.type === "piece") defaultUnit = "piece";

    updatedItems[index] = {
      ...item,
      unit: defaultUnit,
      quantity: 1,
      directPrice: 0,
    };
    setSelectedItems(updatedItems);
  };

  const handleUnitChange = (index, unit) => {
    const updatedItems = [...selectedItems];
    updatedItems[index].unit = unit;
    setSelectedItems(updatedItems);
  };

  const handleQuantityChange = (index, qty) => {
    const updatedItems = [...selectedItems];
    updatedItems[index].quantity = Number(qty) || 0;
    setSelectedItems(updatedItems);
  };

  const handleDirectPriceChange = (index, price) => {
    const updatedItems = [...selectedItems];
    updatedItems[index].directPrice = Number(price) || 0;
    setSelectedItems(updatedItems);
  };

  const calculateSubtotal = (item) => {
    if (item.directPrice && item.directPrice > 0) {
      return Math.ceil(item.directPrice);
    }

    let subtotal = 0;
    if (item.type === "weight") {
      if (item.unit === "kg") subtotal = item.pricePerKg * item.quantity;
      if (item.unit === "g")
        subtotal = (item.pricePerKg / 1000) * item.quantity;
    }
    if (item.type === "volume") {
      if (item.unit === "litre") subtotal = item.pricePerLitre * item.quantity;
      if (item.unit === "ml")
        subtotal = (item.pricePerLitre / 1000) * item.quantity;
    }
    if (item.type === "piece") {
      subtotal = item.pricePerPiece * item.quantity;
    }
    return Math.ceil(subtotal);
  };

  const total = selectedItems.reduce(
    (sum, item) => sum + calculateSubtotal(item),
    0,
  );

  return (
    <div>
      <h2>Bill Page</h2>
      <button onClick={addItem} className="add-item-btn">
        + Add Item
      </button>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          border: "2px solid black",
        }}
      >
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th>Item</th>
            <th>Description</th>
            <th>Unit</th>
            <th>Quantity</th>
            <th>Or Enter Price</th>
            <th>Subtotal (₹)</th>
          </tr>
        </thead>
        <tbody>
          {selectedItems.map((item, index) => (
            <tr key={item.id}>
              <td data-label="Item">
                <Select
                  options={data.map((d) => ({
                    value: d.name,
                    label: `${d.name} - ${d.description}`,
                  }))}
                  value={
                    item.name
                      ? {
                          value: item.name,
                          label: `${item.name} - ${item.description}`,
                        }
                      : null
                  }
                  onChange={(option) => handleSelectChange(index, option.value)}
                  placeholder="Search item..."
                />
              </td>
              <td data-label="Description">{item.description}</td>
              <td data-label="Unit">
                {item.type === "weight" && (
                  <select
                    value={item.unit}
                    onChange={(e) => handleUnitChange(index, e.target.value)}
                  >
                    <option value="kg">kg</option>
                    <option value="g">g</option>
                  </select>
                )}
                {item.type === "volume" && (
                  <select
                    value={item.unit}
                    onChange={(e) => handleUnitChange(index, e.target.value)}
                  >
                    <option value="litre">litre</option>
                    <option value="ml">ml</option>
                  </select>
                )}
                {item.type === "piece" && <span>piece</span>}
              </td>
              <td data-label="Quantity">
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => handleQuantityChange(index, e.target.value)}
                />{" "}
                {item.unit}
              </td>
              <td data-label="Direct Price">
                <input
                  type="number"
                  min="0"
                  value={item.directPrice || ""}
                  onChange={(e) =>
                    handleDirectPriceChange(index, e.target.value)
                  }
                />
              </td>
              <td data-label="Subtotal (₹)">{calculateSubtotal(item)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ marginTop: "20px" }}>Total Bill: ₹{total}</h3>

      <div style={{ marginTop: "20px" }}>
        <Link to="/">
          <button
            style={{
              padding: "10px 20px",
              backgroundColor: "green",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Back to Items
          </button>
        </Link>
      </div>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => window.location.reload()}
          style={{
            padding: "10px 20px",
            backgroundColor: "blue",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Paid
        </button>
      </div>
    </div>
  );
}
