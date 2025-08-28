import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_BASE = "https://dattebayo-api.onrender.com";


export default function Personaje() {
  const { name } = useParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);

  const title = useMemo(() => decodeURIComponent(name || "Personaje"), [name]);

  useEffect(() => {
    if (!name) return;
    const ctrl = new AbortController();

    (async () => {
      try {
        setLoading(true);
        setError("");
        const url = `${API_BASE}/characters?name=${encodeURIComponent(name)}&page=1`;
        const res = await fetch(url, { signal: ctrl.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        const list =
          (Array.isArray(json) && json) ||
          json?.characters ||
          json?.results ||
          json?.items ||
          json?.data ||
          [];

        const item = Array.isArray(list)
          ? list.find(
              (c) => (c?.name || "").toLowerCase() === decodeURIComponent(name).toLowerCase()
            ) || list[0]
          : null;

        setData(item || null);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message || "Error al cargar personaje");
      } finally {
        setLoading(false);
      }
    })();

    return () => ctrl.abort();
  }, [name]);

  const img = useMemo(() => {
    const images = data?.images || data?.image || data?.avatar || [];
    return Array.isArray(images) ? images[0] : typeof images === "string" ? images : null;
  }, [data]);

  return (
    <main style={{ padding: 16, maxWidth: 900, margin: "0 auto" }}>
      <p style={{ marginBottom: 12 }}>
        <Link to="/search?query=">← Volver a la búsqueda</Link>
      </p>

      <h2 style={{ marginBottom: 12 }}>{title}</h2>

      {loading && <p>Cargando…</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {!loading && !error && !data && <p>No se encontró el personaje.</p>}

      {data && (
        <article style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 16 }}>
          <div>
            {img ? (
              <img
                src={img}
                alt={data?.name || "Personaje"}
                style={{ width: "100%", borderRadius: 8, objectFit: "cover" }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: 320,
                  background: "#f3f3f3",
                  borderRadius: 8,
                  display: "grid",
                  placeItems: "center",
                  color: "#999",
                }}
              >
                Sin imagen
              </div>
            )}
          </div>

          <div style={{ alignSelf: "start" }}>
            <h3 style={{ marginTop: 0 }}>{data?.name}</h3>
            {data?.debut && <p><strong>Debut:</strong> {String(data.debut)}</p>}
            {data?.rank && <p><strong>Rango:</strong> {String(data.rank)}</p>}
            {data?.village && <p><strong>Aldea:</strong> {String(data.village)}</p>}
          </div>
        </article>
      )}
    </main>
  );
}