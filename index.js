require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
mongoose.connect("process.env.MONGODB_URI");

app.get("/", (req, res) => {
  try {
    return res.status(200).json("Connexion établie !");
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// IMPORT ROUTE CHARACTERs
const characterRoute = require("./routes/characters");
app.use(characterRoute);

// IMPORT ROUTE COMICS
const comicsRoute = require("./routes/comics");
app.use(comicsRoute);

// IMPORT ROUTE COMICSOFACHARACTER
const comicsOfACharacterRoute = require("./routes/comicsOfACharacter");
app.use(comicsOfACharacterRoute);

// IMPORT ROUTES USER
const userRoutes = require("./routes/user");
app.use(userRoutes);

app.all(/.*/, (req, res) => {
  return res.status(404).json("Not found");
});

app.listen(process.env.PORT, () => {
  console.log("Serveur démarré");
});
