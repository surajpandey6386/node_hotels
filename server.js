const express = require("express");
const app = express();
const db = require("./db");
const bodyParser = require("body-parser");
// const { route } = require('./routes/personRoutes');
app.use(bodyParser.json());
const personRoutes = require("./routes/personRoutes");
const menuRoutes = require("./routes/menuRoutes");



app.use("/person", personRoutes);

app.use("/items", menuRoutes);

app.listen(3000, () => {
  console.log("server is listening on port 3000...");
});
