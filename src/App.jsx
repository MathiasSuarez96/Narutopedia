import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Search from "./pages/Search.jsx";
import Personaje from "./pages/Personaje.jsx"; 
import NotFound from "./pages/NotFound.jsx";   

export default function App() {
  return (
    <>
      <header style={{ padding: 12, borderBottom: "1px solid #e5e5e5" }}>
        <nav style={{ display: "flex", gap: 12 }}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/search?query=Naruto">Search</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/search" element={<Search />} />
        <Route path="/personaje/:name" element={<Personaje />} />
        <Route path="*" element={<NotFound />} /> {/* 404 */}
      </Routes>
    </>
  );
}