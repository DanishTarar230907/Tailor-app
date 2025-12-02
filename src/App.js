import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TailorDashboard from "./pages/TailorDashboard";
import CustomerPage from "./pages/CustomerPages ";
import Measurements from "./pages/Measurements";
import DressRequest from "./pages/DressRequest";
import NavBar from "./components/NavBar";

function App() {
  return (
    <Router>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tailor" element={<TailorDashboard />} />
        <Route path="/customer" element={<CustomerPage />} />
        <Route path="/measurements" element={<Measurements />} />
        <Route path="/dress-request" element={<DressRequest />} />
      </Routes>
    </Router>
  );
}

export default App;
