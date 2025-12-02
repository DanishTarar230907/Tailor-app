import { useState } from "react";
import RequestCard from "../components/RequestCard";

export default function TailorDashboard() {
  const [requests] = useState([
    { id: 1, customer: "Ali", message: "Kameez Shalwar", status: "Pending" },
    { id: 2, customer: "Sara", message: "Formal Dress", status: "Pending" },
  ]);

  return (
    <div className="container">
      <h1>Tailor Dashboard</h1>

      {requests.map((req) => (
        <RequestCard key={req.id} data={req} />
      ))}
    </div>
  );
}
