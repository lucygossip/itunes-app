const { getToken } = require("../controllers/tokenController");

// Define token route
const tokenRoute = (app) => {
  app.get("/api/token", getToken);
};

module.exports = tokenRoute;
