const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Homepage GET (browser me text dikhega)
app.get("/", (req, res) => {
  res.send("<h1 style='color: green;'>✅ Backend is working perfectly!</h1>");
});

// ✅ Info Route GET
app.get("/info", (req, res) => {
  res.send("<h2>Backend Information Route ✅</h2><p>This backend is ready!</p>");
});

// ✅ Check Route GET (JSON response)
app.get("/check", (req, res) => {
  res.json({
    status: "success",
    message: "✅ GET API is working properly!",
  });
});

// ✅ POST Route - Email Validation API
app.post("/validate-email", (req, res) => {
  const { email } = req.body;

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (regex.test(email)) {
    res.json({ valid: true, message: "✅ Your email is valid!" });
  } else {
    res.json({ valid: false, message: "❌ Invalid email format!" });
  }
});

// ✅ Start Server
app.listen(5000, () => {
  console.log("✅ Backend running at http://localhost:5000");
});
