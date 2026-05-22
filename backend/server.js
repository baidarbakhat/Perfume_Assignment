const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const perfumeRoutes = require("./routes/perfumeRoutes");

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Perfume API is running");
});

app.use("/api/perfumes", perfumeRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
