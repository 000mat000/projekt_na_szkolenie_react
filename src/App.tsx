import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Rent from "./pages/Rent";
import Admin from "./pages/Admin";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function App() {
  return (
    <Router>
      <nav className="nav nav-tabs mt-3">
        <Link className="nav-item nav-link" to="/">Strona główna</Link>
        <Link className="nav-item nav-link" to="/rent">Wypożycz</Link>
        <Link className="nav-item nav-link" to="/admin">Admin</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/rent" element={<Rent/>} />
        <Route path="/admin" element={<Admin/>} />
      </Routes>
    </Router>
  );
}