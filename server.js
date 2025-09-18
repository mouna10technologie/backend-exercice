const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware pour parser les requêtes JSON
app.use(express.json());

// Connexion à MongoDB
mongoose
  .connect(
    "mongodb+srv://khalloukimouna123_db_user:ktzhzKWgh7r9dpeS@cluster0.rhsm0nk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("✅ Connecté à MongoDB");
  })
  .catch((err) => {
    console.log(" Erreur de connexion à MongoDB :", err);
  });

// Schéma Mongoose
const userSchema = mongoose.Schema({
  name: String,
  age: Number,
  email: String,
});

// Modèle
const User = mongoose.model("User", userSchema);

// Route GET - Liste des utilisateurs
app.get("/", async (req, res) => {
  const users = await User.find();
  console.log(users);
  res.send(users);
});

// Route POST - Créer un nouvel utilisateur
app.post("/users/new", async (req, res) => {
  const newUser = await User.create(req.body);
  res.send(newUser);
});

// Route PUT - Mettre à jour un utilisateur
app.put("/users/update/:id", async (req, res) => {
  const { id } = req.params;
  const updateUser = await User.findByIdAndUpdate(id, req.body, { new: true });
  res.send(updateUser);
});

// Route DELETE - Supprimer un utilisateur
app.delete("/users/delete/:id", async (req, res) => {
  const { id } = req.params;
  const deleteUser = await User.findByIdAndDelete(id);
  res.send(deleteUser);
});

// Lancer le serveur
app.listen(3001, () => {
  console.log(" Le serveur fonctionne sur le port 3000");
});
