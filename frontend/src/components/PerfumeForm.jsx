import { useState } from "react";

const emptyForm = {
  name: "",
  vibe: "",
  notes: "",
  price: "",
  imageUrl: ""
};

function PerfumeForm({ onAdd, isSaving }) {
  const [formData, setFormData] = useState(emptyForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await onAdd({
        ...formData,
        brand: "Veloura",
        price: Number(formData.price)
      });
      setFormData(emptyForm);
    } catch (error) {
      // Error message is already handled in the parent component.
    }
  };

  return (
    <section className="card">
      <div className="section-head">
        <p className="eyebrow">Studio Drop</p>
        <h2>Add a new scent</h2>
        <p className="section-copy">
          Keep the line-up fresh with a new name, mood, and image.
        </p>
      </div>

      <form className="perfume-form" onSubmit={handleSubmit}>
        <label>
          Scent Name
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Moonwater"
            required
          />
        </label>

        <label>
          Mood
          <input
            type="text"
            name="vibe"
            value={formData.vibe}
            onChange={handleChange}
            placeholder="Clean, bright, rooftop energy"
          />
        </label>

        <label>
          Key Notes
          <input
            type="text"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Bergamot, neroli, white amber"
            required
          />
        </label>

        <label>
          Price
          <input
            type="number"
            name="price"
            min="0"
            value={formData.price}
            onChange={handleChange}
            placeholder="4500"
            required
          />
        </label>

        <label>
          Image URL
          <input
            type="text"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="/images/veloura-editorial.png or https://..."
          />
        </label>

        <button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : "Add To Line-Up"}
        </button>
      </form>
    </section>
  );
}

export default PerfumeForm;
