const axios = require("axios");

const getAllMedia = async (req, res) => {
  try {
    const searchTerm = req.query.item;
    const category = req.query.category;
    const limit = req.query.limit || 25;

    // Check for existing search term
    if (!searchTerm) {
      return res.status(400).json({ message: "Missing search term" });
    }

    // Construct url
    let url = `https://itunes.apple.com/search?term=${encodeURIComponent(searchTerm)}&limit=${Number(limit) || 25}`;

    if (category && category !== "all" && category !== "undefined") {
      url += `&media=${encodeURIComponent(category)}`;
    }

    // Testing if constructed url is correct
    console.log("Calling iTunes API with URL:", url);

    // Fetch data from iTunes
    const response = await axios.get(url);

    // Return results
    return res.json({
      success: true,
      count: response.data.resultCount,
      results: response.data.results,
    });
  } catch (error) {
    console.error("Error fetching media:", error.message, error.stack);
    return res
      .status(500)
      .json({ success: false, message: "Server error", detail: error.message });
  }
};

module.exports = { getAllMedia };
