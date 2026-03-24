const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Simple logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

// /notes endpoints
app.use("/notes", require("./api/notes"));

app.use((req, res, next) => {
  next({ status: 404, message: "Endpoint not found." });
});

app.use((error, req, res, next ) => {
  console.error(error)
  res.status(error.status ?? 500);
  res.json(error.message ?? "Sorry something went wrong!");
});


app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}...`);
});
