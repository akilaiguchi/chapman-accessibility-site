const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const reportRoutes = require("./routes/reports");
const testRoutes = require("./routes/test");
const buildingRoutes = require("./routes/buildings");
const markerRoutes = require("./routes/markers");
const reactionRoutes = require("./routes/reactions");
const commentRoutes = require("./routes/comments");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api/reports", reportRoutes);
app.use("/api/buildings", buildingRoutes);
app.use("/api/markers", markerRoutes);
app.use("/api/reactions", reactionRoutes);
app.use("/api/comments", commentRoutes);
app.use("/", testRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
