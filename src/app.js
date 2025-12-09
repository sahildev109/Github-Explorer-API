
const express = require("express");
const repoRoutes = require("./routes/repoRoutes");

const app = express();


app.use(express.json());

// up check
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "GitHub Explorer API is running",
  });
});


app.use("/api", repoRoutes);


app.use((req, res, next) => {
  res.status(404).json({
    error: "Not Found",
    message: "The requested resource was not found",
  });
});


app.use((err, req, res, next) => {
  console.error("Error handler:", err.message);

 
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    error: err.name || "ServerError",
    message: err.message || "Something went wrong",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
