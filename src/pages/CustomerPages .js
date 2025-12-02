import { Link } from "react-router-dom";

export default function CustomerPages() {
  return (
    <div className="container">
      <h1>Customer Panel</h1>

      <Link to="/measurements">
        <button>Enter Measurements</button>
      </Link>

      <br /><br />

      <Link to="/dress-request">
        <button>Send Dress Request</button>
      </Link>
    </div>
  );
}
