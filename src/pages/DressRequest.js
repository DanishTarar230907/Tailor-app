import { useState } from "react";

export default function DressRequest() {
  const [req, setReq] = useState("");

  return (
    <div className="container">
      <h1>Dress Request</h1>

      <textarea
        className="textarea"
        rows="4"
        placeholder="Describe your dress design"
        onChange={(e) => setReq(e.target.value)}
      ></textarea>

      <button>Send Request</button>
    </div>
  );
}
