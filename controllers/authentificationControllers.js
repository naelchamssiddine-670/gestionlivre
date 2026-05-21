const db = require("../models");
// L'objet db contient la connexion Sequelize et les modèles déclarés.

const Livre = db.livres;
// On récupère ici le modèle Livre pour créer des enregistrements.

module.exports = {

    // Fonction pour afficher la vue du formulaire d'ajout d'un livre
    livreView: (req, res) => {
        res.render("livre");
    },

    // Fonction pour enregistrer un livre
    ajouterLivre: async (req, res) => {

        console.log("### Controller ajouterLivre ***");
        console.log("### Controller - req.body : ", req.body);

        // Récupération des données du formulaire
        const titreLivre = req.body.titre;
        const auteurLivre = req.body.auteur;
        const statusPublicationLivre = req.body.statusPublication;

        console.log("### titre : ", titreLivre);
        console.log("### auteur : ", auteurLivre);
        console.log("### statusPublication : ", statusPublicationLivre);

        // Vérification des champs obligatoires
        if (!titreLivre || !auteurLivre || !statusPublicationLivre) {

            return res.render("livre", {
                error: "Veuillez remplir tous les champs."
            });
        }

        // Insertion du livre dans la base de données
        try {

            const nouveauLivre = await Livre.create({
                titre: titreLivre,
                auteur: auteurLivre,
                statusPublication: statusPublicationLivre
            });

            console.log("Livre créé avec succès : ", nouveauLivre);

            res.redirect("/");

        } catch (err) {

            console.log("Erreur lors de la création du livre : ", err);

            return res.status(500).send("Erreur lors de la création du livre");
        }
    }
};