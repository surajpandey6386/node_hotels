const express = require("express");
const router = express.Router();
const Person = require("../models/person");
router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const newPerson = new Person(data);
    const response = await newPerson.save();
    console.log("data saved");
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "internal serve error" });
  }
});
router.get("/", async (req, res) => {
  try {
    const data = await Person.find();
    console.log("data fetched");
    res.status(200).json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "internal server error" });
  }
});
router.get("/:worktype", async (req, res) => {
  try {
    const worktype = req.params.worktype;
    if (worktype == "chef" || worktype == "manager" || worktype == "waiter") {
      const response = await Person.find({ work: worktype });
      console.log("response fetched");
      res.status(200).json(response);
    } else {
      console.log("invalid worktype!");
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "internal server error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const personid = req.params.id;
    const updatePersonData = req.body;
    const response = await Person.findByIdAndUpdate(
      personid,
      updatePersonData,
      {
        new: true, //return the updated document
        runValidators: true, // runs mongoose validations
      }
    );
    if (!response) {
      console.log(" id not found");
    }
    res.status(200).json(response);
    console.log("person updated");
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "internal server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const personid = req.params.id;
    const deletePerson = await Person.findByIdAndDelete(personid);
    if (!deletePerson) {
      console.log("person not found");
    }
    res.status(200).json(deletePerson);
    console.log("person deleted");
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "internal server error" });
  }
});
module.exports = router;
