const express = require("express");
const axios = require("axios");
const router = express.Router();

router.get("/characters", async (req, res) => {
  try {
    let limit = 100;
    let filters = "";
    if (req.query.page) {
      let skip = (req.query.page - 1) * limit;
      filters = filters + `&skip=${skip}`;
    }
    if (req.query.name) {
      filters = filters + `&name=${req.query.name}`;
    }
    const response = await axios.get(
      `https://lereacteur-marvel-api.herokuapp.com/characters?apiKey=${process.env.API_key}&${filters}`,
    );
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;
