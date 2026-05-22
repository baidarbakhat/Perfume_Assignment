import { useEffect, useState } from "react";
import PerfumeForm from "./components/PerfumeForm";
import PerfumeList from "./components/PerfumeList";

const API_URL = "http://127.0.0.1:5000/api/perfumes";
const curatedCollection = [
  {
    name: "Satin Code",
    vibe: "Silky, glowy, first-date favorite",
    notes: "Champagne peach, cashmere musk, vanilla cream",
    imageUrl: "/images/veloura-editorial.png",
    price: 7600
  },
  {
    name: "Afterparty Fig",
    vibe: "Glossy, warm, low-light favorite",
    notes: "Black fig, iris, smoked sugar",
    imageUrl: "/images/afterparty-fig.png",
    price: 6800
  },
  {
    name: "Rose Circuit",
    vibe: "Powdery, plush, ready-for-selfie energy",
    notes: "Rose milk, airy peony, clean suede",
    imageUrl: "/images/rose-circuit.png",
    price: 6500
  },
  {
    name: "Soft Static",
    vibe: "Skin scent with expensive hoodie energy",
    notes: "Cashmere, pink pepper, cedar milk",
    imageUrl: "/images/soft-static.png",
    price: 6400
  },
  {
    name: "Ember Haze",
    vibe: "Deep, resinous, after-dark signature",
    notes: "Amber resin, oud smoke, burnt saffron",
    imageUrl: "/images/ember-haze.png",
    price: 7900
  }
];

const decoratePerfumes = (items) =>
  items.map((perfume, index) => {
    const curatedPerfume = curatedCollection[index];
    const needsUpgrade =
      perfume.imageUrl?.endsWith(".svg") || !perfume.imageUrl;

    if (!curatedPerfume || !needsUpgrade) {
      return perfume;
    }

    return {
      ...perfume,
      ...curatedPerfume,
      brand: perfume.brand || "Veloura"
    };
  });

function App() {
  const [perfumes, setPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState("");
  const featuredPerfume =
    perfumes.find(
      (perfume) => perfume.name === "Satin Code" || perfume.name === "Cloud Theory"
    ) || perfumes[0];
  const entryPrice = perfumes.length
    ? Math.min(...perfumes.map((perfume) => perfume.price))
    : 5900;

  const fetchPerfumes = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Could not load perfumes.");
      }

      const data = await response.json();
      setPerfumes(decoratePerfumes(data));
    } catch (fetchError) {
      setError(fetchError.message || "Something went wrong while loading data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPerfumes();
  }, []);

  const handleAddPerfume = async (newPerfume) => {
    setIsSaving(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newPerfume)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not add perfume.");
      }

      setPerfumes((current) => decoratePerfumes([data, ...current]));
    } catch (saveError) {
      setError(saveError.message || "Something went wrong while saving data.");
      throw saveError;
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeletePerfume = async (id) => {
    setIsDeleting(id);
    setError("");

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not delete perfume.");
      }

      setPerfumes((current) => current.filter((perfume) => perfume._id !== id));
    } catch (deleteError) {
      setError(deleteError.message || "Something went wrong while deleting data.");
    } finally {
      setIsDeleting("");
    }
  };

  return (
    <main className="page-shell">
      <header className="topbar">
        <div>
          <p className="brand-mark">Veloura</p>
          <p className="topbar-subtext">Scent studio</p>
        </div>

        <nav className="topbar-nav">
          <span>Collections</span>
          <span>Layering</span>
          <span>Journal</span>
        </nav>
      </header>

      <section className="hero-panel">
        <div className="hero-copy-block">
          <p className="eyebrow">New season edit</p>
          <h1>Perfume visuals that feel straight out of your saved moodboard.</h1>
          <p className="hero-text">
            Modern blends, glossy bottles, and soft-luxe notes designed for
            mirror selfies, late dinners, and slow mornings.
          </p>

          <div className="hero-badges">
            <span>Editorial-worthy packaging</span>
            <span>Free delivery over PKR 8,000</span>
            <span>Small-batch scent drops</span>
          </div>
        </div>

        <div className="hero-visual-card">
          <img
            src="/images/veloura-editorial.png"
            alt={featuredPerfume?.name || "Veloura fragrance line-up"}
            className="hero-image"
          />

          <div className="hero-highlight">
            <p className="highlight-label">Most wanted right now</p>
            <h2>{featuredPerfume?.name || "Cloud Theory"}</h2>
            <p>
              {featuredPerfume?.notes || "Pear skin, white tea, soft musk"}
            </p>
          </div>
        </div>
      </section>

      <section className="insight-strip">
        <article className="insight-card">
          <p className="insight-label">Collection size</p>
          <strong>{perfumes.length || 4} scents</strong>
        </article>
        <article className="insight-card">
          <p className="insight-label">Starting from</p>
          <strong>PKR {entryPrice.toLocaleString()}</strong>
        </article>
        <article className="insight-card">
          <p className="insight-label">Signature profile</p>
          <strong>Glassy florals, creamy musk, amber woods</strong>
        </article>
      </section>

      <section className="mood-grid">
        <article className="mood-card mood-card-light">
          <img src="/images/rose-circuit.png" alt="Rose Circuit campaign" />
          <div className="mood-copy">
            <p className="eyebrow">Soft focus</p>
            <h2>Rose-forward blends with a polished pink finish.</h2>
            <p>Powdery florals, glossy bottles, vanity-table energy.</p>
          </div>
        </article>

        <article className="mood-card mood-card-dark">
          <img src="/images/ember-haze.png" alt="Ember Haze campaign" />
          <div className="mood-copy">
            <p className="eyebrow">After dark</p>
            <h2>Amber smoke, oud warmth, and a richer side of the line-up.</h2>
            <p>For nights when soft glow needs a little mystery.</p>
          </div>
        </article>
      </section>

      {error && <p className="message error-message">{error}</p>}
      {loading && <p className="message">Refreshing the line-up...</p>}

      <section className="content-grid">
        <div className="collection-column">
          {!loading && (
            <PerfumeList
              perfumes={perfumes}
              onDelete={handleDeletePerfume}
              isDeleting={isDeleting}
            />
          )}
        </div>

        <aside className="studio-column">
          <PerfumeForm onAdd={handleAddPerfume} isSaving={isSaving} />

          <section className="card note-card">
            <p className="eyebrow">Why people keep coming back</p>
            <h2>Easy to wear, hard to forget</h2>
            <p className="section-copy">
              Think luminous citrus, creamy woods, soft florals, and a clean
              dry down that never feels too heavy.
            </p>
          </section>
        </aside>
      </section>
    </main>
  );
}

export default App;
