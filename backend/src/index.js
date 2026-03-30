const jwt = require("jsonwebtoken");

const SECRET = "123456";

// LOGIN API
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "123") {
    const token = jwt.sign({ user: username }, SECRET);
    res.json({ token });
  } else {
    res.status(401).send("Sai tài khoản");
  }
});