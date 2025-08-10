const jwt = require("jsonwebtoken");

// Define middleware to check for valid token
function jwtMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).json({ message: "Missing token" });

  jwt.verify(token, "your-secret-key", (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    next();
  });
}

// Export the middleware to be used in mediaRoute.js
module.exports = {
  jwtMiddleware,
};
