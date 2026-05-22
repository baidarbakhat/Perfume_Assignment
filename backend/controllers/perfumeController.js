const Perfume = require("../models/Perfume");
const samplePerfumes = require("../data/samplePerfumes");

const getPerfumes = async (req, res) => {
  try {
    let perfumes = await Perfume.find().sort({ createdAt: -1 });

    if (perfumes.length === 0) {
      await Perfume.insertMany(samplePerfumes);
      perfumes = await Perfume.find().sort({ createdAt: -1 });
    }

    res.status(200).json(perfumes);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch perfumes right now." });
  }
};

const addPerfume = async (req, res) => {
  try {
    const { name, brand, vibe, notes, price, imageUrl } = req.body;

    if (!name || !notes || price === undefined) {
      return res.status(400).json({ message: "Please add the scent name, notes, and price." });
    }

    if (Number.isNaN(Number(price)) || Number(price) < 0) {
      return res.status(400).json({ message: "Please enter a valid price." });
    }

    const perfume = await Perfume.create({
      name: name.trim(),
      brand: brand?.trim() || "Veloura",
      vibe: vibe?.trim() || "New drop",
      notes: notes.trim(),
      imageUrl: imageUrl?.trim() || "/images/rose-circuit.png",
      price: Number(price)
    });

    res.status(201).json(perfume);
  } catch (error) {
    res.status(500).json({ message: "Unable to add perfume right now." });
  }
};

const deletePerfume = async (req, res) => {
  try {
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid perfume id." });
    }

    const perfume = await Perfume.findByIdAndDelete(req.params.id);

    if (!perfume) {
      return res.status(404).json({ message: "Perfume not found." });
    }

    res.status(200).json({ message: "Perfume deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Unable to delete perfume right now." });
  }
};

module.exports = {
  getPerfumes,
  addPerfume,
  deletePerfume
};
