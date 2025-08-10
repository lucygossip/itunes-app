const { getAllMedia } = require("..//..//controllers/mediaController");
const { jwtMiddleware } = require("../../middleware/jwtMiddleware");

// Define media route and incorporate middleware
const mediaRoute = (app) => {
  app.get("/api/media", jwtMiddleware, getAllMedia);
};

module.exports = mediaRoute;
