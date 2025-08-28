import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main style={{ padding: 16, textAlign: "center" }}>
      <h2>404</h2>
      <p>Página no encontrada.</p>
      <p><Link to="/">Volver al Home</Link></p>
    </main>
  );
}