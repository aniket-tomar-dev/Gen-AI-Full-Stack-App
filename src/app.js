const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();

const authRouter = require("./routes/auth.route");
app.use(cookieParser());
app.use(express.json());

app.use("/api/auth", authRouter);

app.get("/", (req, res) => {
  res.status(200).json({ message: "API is working!" });
});
module.exports = app;
