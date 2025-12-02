import { useState } from "react";

export default function Measurements() {
  const [data, setData] = useState({
    chest: "",
    waist: "",
    length: ""
  });

  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  return (
    <div className="container">
      <h1>Customer Measurements</h1>

      <input
        className="input"
        name="chest"
        placeholder="Chest (inches)"
        onChange={handleChange}
      />

      <input
        className="input"
        name="waist"
        placeholder="Waist (inches)"
        onChange={handleChange}
      />

      <input
        className="input"
        name="length"
        placeholder="Dress Length"
        onChange={handleChange}
      />

      <button>Save Measurements</button>
    </div>
  );
}
