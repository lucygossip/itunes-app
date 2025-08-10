const jwt = require("jsonwebtoken");

// Use jwt to generate a token
const getToken = (req, res) => {
    const token = jwt.sign({ access: 'media-api' }, 'your-secret-key', { expiresIn: '1h' });
  res.json({ token });
}

module.exports = { getToken };