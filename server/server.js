const express = require("express");
const cors = require("cors");
const app = express();

// Define the port number for the server
const PORT = process.env.PORT || 8080;

// Enable Cross-Origin Resource Sharing
app.use(cors());

// Require routes
const tokenRoute = require("./routes/tokenRoute");
const mediaRoute = require("./routes/secure/mediaRoute");

tokenRoute(app);
mediaRoute(app);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
