const express = require("express");
const cors = require("cors");
const path = require("path");

const apiRoutes = require("./src/presentation/routes/apiRoutes");
const { seedApplication } = require("./src/application/services/bootstrapService");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

seedApplication();

app.use("/api", apiRoutes);

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Akilli Kampus sistemi calisiyor: http://localhost:${PORT}`);
});
