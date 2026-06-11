const express = require("express");
const app = express();
app.get("/", (_req, res) => res.send("Varity Vercel-express fixture OK"));
app.listen(process.env.PORT || 3000, "0.0.0.0");