function PerfumeList({ perfumes, onDelete, isDeleting }) {
  if (perfumes.length === 0) {
    return (
      <section className="card collection-shell">
        <div className="section-head">
          <p className="eyebrow">Collection</p>
          <h2>The shelf is quiet right now</h2>
        </div>
        <p className="muted-text">
          Add a new release from the studio panel and it will land here.
        </p>
      </section>
    );
  }

  return (
    <section className="card collection-shell">
      <div className="section-head">
        <p className="eyebrow">Collection</p>
        <h2>Current line-up</h2>
        <p className="section-copy">
          Small-batch scents built for desk days, dinner plans, and every mood
          in between.
        </p>
      </div>

      <div className="perfume-grid">
        {perfumes.map((perfume) => (
          <article className="perfume-item" key={perfume._id}>
            <div className="perfume-image-wrap">
              <img src={perfume.imageUrl} alt={perfume.name} className="perfume-image" />
            </div>

            <div className="perfume-meta">
              <p className="product-label">{perfume.brand}</p>
              <h3>{perfume.name}</h3>
              <p className="brand-name">{perfume.vibe}</p>
            </div>

            <p className="notes-line">{perfume.notes}</p>

            <div className="product-footer">
              <p className="price-tag">PKR {Number(perfume.price).toLocaleString()}</p>
              <span className="size-pill">50 mL</span>
            </div>

            <button
              className="delete-button"
              onClick={() => onDelete(perfume._id)}
              disabled={isDeleting === perfume._id}
            >
              {isDeleting === perfume._id ? "Removing..." : "Remove"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default PerfumeList;
