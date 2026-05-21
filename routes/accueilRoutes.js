const express = require("express");

// Initialisation du routeur Express
const router = express.Router();

// Import du contrôleur Livre
const livreController = require("../controllers/livreController");

// =======================================
// ROUTE ACCUEIL
// =======================================
router.get("/", (req, res) => {
    res.send("Bienvenue dans l'application de gestion des livres");
});

// =======================================
// CRÉER UN LIVRE
// POST : localhost:3000/livres
// =======================================
router.post("/livres", livreController.create);

// =======================================
// RÉCUPÉRER TOUS LES LIVRES
// GET : localhost:3000/livres
// =======================================
router.get("/livres", livreController.findAll);

// =======================================
// RÉCUPÉRER UN LIVRE PAR ID
// GET : localhost:3000/livres/1
// =======================================
router.get("/livres/:id", livreController.findOne);

// =======================================
// METTRE À JOUR UN LIVRE
// PUT : localhost:3000/livres/1
// =======================================
router.put("/livres/:id", livreController.update);

// =======================================
// SUPPRIMER UN LIVRE
// DELETE : localhost:3000/livres/1
// =======================================
router.delete("/livres/:id", livreController.delete);

// =======================================
// SUPPRIMER TOUS LES LIVRES
// DELETE : localhost:3000/livres
// =======================================
router.delete("/livres", livreController.deleteAll);

// =======================================
// RECHERCHER UN LIVRE
// GET : localhost:3000/recherche?motcle=Harry
// =======================================
router.get("/recherche", livreController.search);

// Export du routeur
module.exports = router;