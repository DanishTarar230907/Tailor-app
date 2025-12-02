export default function RequestCard({ data }) {
  return (
    <div className="card">
      <h3>Customer: {data.customer}</h3>
      <p><strong>Request:</strong> {data.message}</p>
      <p><strong>Status:</strong> {data.status}</p>

      <button>Accept Request</button>
    </div>
  );
}
