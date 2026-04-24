import { useEffect, useMemo, useState } from "react";
import { createDesign, getDesign } from "./api/designs";
import {
  clearCurrentDesign,
  getCurrentDesign,
  saveCurrentDesign,
} from "./storage/designStorage";

function App() {
  const [name, setName] = useState("my-first-design");
  const [ttlHours, setTtlHours] = useState(24);
  const [currentDesign, setCurrentDesign] = useState(null);
  const [designData, setDesignData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const savedDesign = getCurrentDesign();
    if (savedDesign) {
      setCurrentDesign(savedDesign);
    }
  }, []);

  const isExpired = useMemo(() => {
    if (!currentDesign?.expiresAt) {
      return false;
    }
    return new Date(currentDesign.expiresAt).getTime() < Date.now();
  }, [currentDesign]);

  async function onCreateDesign(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    setDesignData(null);

    try {
      const created = await createDesign({
        name: name.trim() || "untitled-design",
        ttlHours: Number(ttlHours) || 24,
      });

      const persistedDesign = {
        designId: created.design_id,
        editKey: created.edit_key,
        viewKey: created.view_key,
        expiresAt: created.expires_at,
      };

      saveCurrentDesign(persistedDesign);
      setCurrentDesign(persistedDesign);
      setMessage("Design created and saved to localStorage.");
    } catch (err) {
      setError(err.message || "Failed to create design.");
    } finally {
      setLoading(false);
    }
  }

  async function onLoadSavedDesign() {
    if (!currentDesign) {
      return;
    }

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const design = await getDesign({
        designId: currentDesign.designId,
        key: currentDesign.viewKey || currentDesign.editKey,
      });
      setDesignData(design);
      setMessage("Loaded saved design from backend.");
    } catch (err) {
      if (err.status === 410) {
        clearCurrentDesign();
        setCurrentDesign(null);
        setDesignData(null);
        setError("Saved design expired. Local record cleared. Create a new design.");
      } else {
        setError(err.message || "Failed to load saved design.");
      }
    } finally {
      setLoading(false);
    }
  }

  function onClearSavedDesign() {
    clearCurrentDesign();
    setCurrentDesign(null);
    setDesignData(null);
    setMessage("Saved design cleared from this browser.");
    setError("");
  }

  return (
    <main className="app">
      <h1>Protoblade Frontend Starter</h1>
      <p className="muted">
        First-step MVP: create a design, store keys locally, and reload it later.
      </p>

      <section className="card">
        <h2>New Design</h2>
        <form onSubmit={onCreateDesign} className="form">
          <label>
            Design name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="my-first-design"
            />
          </label>

          <label>
            TTL (hours)
            <input
              type="number"
              min="1"
              value={ttlHours}
              onChange={(e) => setTtlHours(e.target.value)}
            />
          </label>

          <button type="submit" disabled={loading}>
            {loading ? "Working..." : "Create Design"}
          </button>
        </form>
      </section>

      <section className="card">
        <h2>Saved Design</h2>
        {!currentDesign ? (
          <p className="muted">No saved design in localStorage.</p>
        ) : (
          <div>
            <p>
              <strong>design_id:</strong> {currentDesign.designId}
            </p>
            <p>
              <strong>expires_at:</strong> {currentDesign.expiresAt || "n/a"}
            </p>
            <p>
              <strong>status:</strong> {isExpired ? "expired" : "active"}
            </p>
            <div className="actions">
              <button onClick={onLoadSavedDesign} disabled={loading || isExpired}>
                Load Saved Design
              </button>
              <button onClick={onClearSavedDesign} type="button" className="secondary">
                Clear Saved Design
              </button>
            </div>
          </div>
        )}
      </section>

      {message ? <p className="message ok">{message}</p> : null}
      {error ? <p className="message error">{error}</p> : null}

      {designData ? (
        <section className="card">
          <h2>Design Response</h2>
          <pre>{JSON.stringify(designData, null, 2)}</pre>
        </section>
      ) : null}
    </main>
  );
}

export default App;
