const express = require("express");
const {
  getPerfumes,
  addPerfume,
  deletePerfume
} = require("../controllers/perfumeController");

const router = express.Router();

router.get("/", getPerfumes);
router.post("/", addPerfume);
router.delete("/:id", deletePerfume);

module.exports = router;
