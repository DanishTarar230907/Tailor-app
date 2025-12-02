import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/tailor">Tailor Dashboard</Link>
      <Link to="/customer">Customer Page</Link>
    </nav>
  );
}
