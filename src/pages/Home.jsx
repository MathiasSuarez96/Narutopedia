import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { SearchContext } from "../Context/SearchContext.jsx"; 

export default function Home() {
  const { query, setQuery } = useContext(SearchContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/search?query=${encodeURIComponent(q)}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Buscar personaje"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  );
}