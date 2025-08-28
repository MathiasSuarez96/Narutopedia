import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";

const API_BASE = "https://dattebayo-api.onrender.com";


export default function Search() {
  const [params] = useSearchParams();
  const query = (params.get("query") || "").trim();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);

  const title = useMemo(
    () => (query ? `Resultados para: ${query}` : "Sin búsqueda"),
    [query]
  );

  useEffect(() => {
    if (!query) {
      setResults([]);
      setError("");
      return;
    }

    const ctrl = new AbortController();

    async function run() {
      try {
        setLoading(true);
        setError("");

        const url = `${API_BASE}/characters?name=${encodeURIComponent(
          query
        )}&page=1`;

        const res = await fetch(url, { signal: ctrl.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();

        
        const list =
          (Array.isArray(data) && data) ||
          data?.characters ||
          data?.results ||
          data?.items ||
          data?.data ||
          [];

        setResults(Array.isArray(list) ? list : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Error al buscar personajes");
          setResults([]);
        }
      } finally {
        setLoading(false);
      }
    }

    run();
    return () => ctrl.abort();
  }, [query]);

  return (
    <main style={{ padding: 16, maxWidth: 900, margin: "0 auto" }}>
      <h2 style={{ marginBottom: 12 }}>{title}</h2>

      {!query && <p>Volvé al Home y escribí un personaje para buscar.</p>}
      {loading && <p>Cargando…</p>}
      {error && (
        <p style={{ color: "crimson" }}>
          {error} — Revisá que la API esté online. Si persiste, cambiá API_BASE.
        </p>
      )}

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 12,
        }}
      >
        {results.map((ch, i) => {
          const id = ch?.id || ch?._id || ch?.name || i;
          const name = ch?.name || ch?.full_name || "Sin nombre";
          const images = ch?.images || ch?.image || ch?.avatar || [];
          const img = Array.isArray(images)
            ? images[0]
            : typeof images === "string"
            ? images
            : null;

          return (
            <Link
              key={id}
              to={`/personaje/${encodeURIComponent(name)}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <article
                style={{
                  border: "1px solid #e5e5e5",
                  borderRadius: 8,
                  padding: 12,
                }}
              >
                {img ? (
                  <img
                    src={img}
                    alt={name}
                    style={{
                      width: "100%",
                      height: 220,
                      objectFit: "cover",
                      borderRadius: 6,
                      marginBottom: 8,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: 220,
                      background: "#f3f3f3",
                      borderRadius: 6,
                      marginBottom: 8,
                      display: "grid",
                      placeItems: "center",
                      color: "#999",
                      fontSize: 14,
                    }}
                  >
                    Sin imagen
                  </div>
                )}

                <h3 style={{ margin: "4px 0 8px" }}>{name}</h3>

                {ch?.debut && (
                  <p style={{ fontSize: 13, opacity: 0.8 }}>
                    <strong>Debut:</strong> {String(ch.debut)}
                  </p>
                )}
                {ch?.rank && (
                  <p style={{ fontSize: 13, opacity: 0.8 }}>
                    <strong>Rango:</strong> {String(ch.rank)}
                  </p>
                )}
              </article>
            </Link>
          );
        })}
      </section>

      {!loading && !error && query && results.length === 0 && (
        <p>No se encontraron personajes con “{query}”.</p>
      )}
    </main>
  );
}