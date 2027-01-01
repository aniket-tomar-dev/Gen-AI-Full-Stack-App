const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

const authRouter = require("./routes/auth.route");
app.use("/api/auth", authRouter);

const documentRouter = require("./routes/document.route");
app.use("/api/documents", documentRouter);

app.get("/", (req, res) => {
  res.status(200).json({ message: "API is working!" });
});
module.exports = app;
