require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/admin", require("./routes/admin.routes"));
app.use("/api/panel", require("./routes/panel.routes"));
app.use("/api/voter", require("./routes/voter.routes"));
app.use("/uploads", express.static("uploads"));



app.listen(5000, () =>
  console.log("Server running on port 5000")
);
