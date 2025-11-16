const express = require("express");
const router = express.Router();
const items = require("../models/menuItem");
const { route } = require("./personRoutes");

router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const newItem = new items(data);
    const response = await newItem.save();
    console.log("item saved");
    res.status(200).json(response);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "internal server error" });
  }
});
router.get("/", async (req, res) => {
  try {
    const data = await items.find();
    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "internal server error" });
  }
});

router.get("/:tastetype", async (req, res) => {
  try {
    const tastetype = req.params.tastetype;
    if (tastetype == "sweet" || tastetype == "spicy" || tastetype == "sour") {
      const response = await items.find({ taste: tastetype });
      res.status(200).json(response);
      console.log("data fetched");
    } else {
      console.log("invalid tastetype");
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "internal server error" });
  }
});



module.exports = router;
