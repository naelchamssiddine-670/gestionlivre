const db = require("../models"); // charge l'objet de connexion à la base de données
const Livre = db.livres; // récupère le modèle Livre depuis l'objet db

const livreController = { // objet qui contient tous les contrôleurs de livres

    // =========================
    // Afficher la page des livres
    // =========================
    livreView: async (req, res) => { // action pour afficher tous les livres
        try {
            const livres = await Livre.findAll(); // récupère tous les livres
            res.status(200).json(livres); // renvoie les livres en JSON
        } catch (err) {
            console.log(err); // affiche l'erreur dans la console
            res.status(500).json({ error: "Erreur lors du chargement des livres" }); // renvoie une erreur 500
        }
    },

    // =========================
    // CRÉER UN LIVRE
    // =========================
    ajouterLivre: async (req, res) => { // action pour créer un nouveau livre
        console.log("### Ajouter Livre"); // journalise l'appel de la route
        const { titre: titreLivre, auteur: auteurLivre, statusPublication: statusPublicationLivre } = req.body || {}; // récupère les champs du corps de la requête

        if (!titreLivre || !auteurLivre || statusPublicationLivre === undefined) { // vérifie que tous les champs sont présents
            return res.status(400).json({ error: "Veuillez remplir tous les champs." }); // renvoie une erreur 400 si un champ manque
        }

        try {
            const nouveauLivre = await Livre.create({ // crée le livre en base
                titre: titreLivre, // titre du livre
                auteur: auteurLivre, // auteur du livre
                statusPublication: statusPublicationLivre // statut de publication
            });
            res.status(201).json({ // renvoie le livre créé avec un statut 201
                message: "Livre ajouté avec succès",
                livre: nouveauLivre
            });
        } catch (err) {
            console.log(err); // journalise l'erreur en cas d'échec de création
            res.status(500).json({ error: "Erreur lors de l'ajout du livre" }); // renvoie une erreur 500
        }
    },

    // =========================
    // RÉCUPÉRER TOUS LES LIVRES
    // =========================
    recupererLivres: async (req, res) => { // action pour récupérer tous les livres
        try {
            const livres = await Livre.findAll(); // récupère tous les livres depuis la base
            res.status(200).json(livres); // renvoie la liste des livres
        } catch (err) {
            console.log(err); // journalise l'erreur
            res.status(500).json({ error: "Erreur lors de la récupération des livres" }); // renvoie une erreur 500
        }
    },

    // =========================
    // RÉCUPÉRER UN LIVRE PAR ID
    // =========================
    recupererLivreParId: async (req, res) => { // action pour récupérer un livre par son ID
        const idLivre = req.params.id; // récupère l'ID depuis les paramètres de l'URL
        try {
            const livre = await Livre.findByPk(idLivre); // recherche le livre par clé primaire
            if (!livre) return res.status(404).json({ error: "Livre non trouvé" }); // renvoie 404 si pas trouvé
            res.status(200).json(livre); // renvoie le livre trouvé
        } catch (err) {
            console.log(err); // journalise l'erreur
            res.status(500).json({ error: "Erreur lors de la récupération du livre" }); // renvoie une erreur 500
        }
    },

    // =========================
    // METTRE À JOUR UN LIVRE
    // =========================
    modifierLivre: async (req, res) => { // action pour modifier un livre existant
        const idLivre = req.params.id; // récupère l'ID du livre à modifier
        const { titre: titreLivre, auteur: auteurLivre, statusPublication: statusPublicationLivre } = req.body || {}; // récupère les nouveaux champs depuis le corps

        if (!titreLivre || !auteurLivre || statusPublicationLivre === undefined) { // vérifie que les champs sont valides
            return res.status(400).json({ error: "Données manquantes ou incorrectes" }); // renvoie une erreur 400 si invalides
        }

        try {
            const livre = await Livre.findByPk(idLivre); // cherche le livre à modifier
            if (!livre) return res.status(404).json({ error: "Livre non trouvé" }); // renvoie 404 si pas trouvé

            livre.titre = titreLivre; // met à jour le titre
            livre.auteur = auteurLivre; // met à jour l'auteur
            livre.statusPublication = statusPublicationLivre; // met à jour le statut de publication
            await livre.save(); // enregistre les modifications

            res.status(200).json({ message: "Livre mis à jour avec succès", livre }); // renvoie le livre modifié
        } catch (err) {
            console.log(err); // journalise l'erreur
            res.status(500).json({ error: "Erreur lors de la modification du livre" }); // renvoie une erreur 500
        }
    },

    // =========================
    // SUPPRIMER UN LIVRE
    // =========================
    supprimerLivre: async (req, res) => { // action pour supprimer un livre par ID
        const idLivre = req.params.id; // récupère l'ID du livre à supprimer
        try {
            const livre = await Livre.findByPk(idLivre); // cherche le livre à supprimer
            if (!livre) return res.status(404).json({ error: "Livre non trouvé" }); // renvoie 404 si non trouvé

            await livre.destroy(); // supprime le livre
            res.status(200).json({ message: "Livre supprimé avec succès" }); // renvoie un message de succès
        } catch (err) {
            console.log(err); // journalise l'erreur
            res.status(500).json({ error: "Erreur lors de la suppression du livre" }); // renvoie une erreur 500
        }
    },

    // =========================
    // SUPPRIMER TOUS LES LIVRES
    // =========================
    deleteAll: async (req, res) => { // action pour supprimer tous les livres
        try {
            const deletedCount = await Livre.destroy({ where: {}, truncate: true }); // supprime toutes les lignes de la table
            res.status(200).json({ message: `${deletedCount} livres supprimés avec succès` }); // renvoie le nombre supprimé
        } catch (err) {
            console.log(err); // journalise l'erreur
            res.status(500).json({ error: "Erreur lors de la suppression de tous les livres" }); // renvoie une erreur 500
        }
    },

    // =========================
    // RECHERCHER UN LIVRE
    // =========================
    rechercherLivre: async (req, res) => { // action pour rechercher un livre par titre
        const recherche = req.query.titre; // récupère le paramètre de recherche depuis la query string
        try {
            const livres = await Livre.findAll({ where: { titre: recherche } }); // recherche les livres correspondants
            res.status(200).json(livres); // renvoie les résultats
        } catch (err) {
            console.log(err); // journalise l'erreur
            res.status(500).json({ error: "Erreur lors de la recherche" }); // renvoie une erreur 500
        }
    }
};

livreController.create = livreController.ajouterLivre; // alias pour la route create
livreController.findAll = livreController.recupererLivres; // alias pour la route findAll
livreController.findOne = livreController.recupererLivreParId; // alias pour la route findOne
livreController.update = livreController.modifierLivre; // alias pour la route update
livreController.delete = livreController.supprimerLivre; // alias pour la route delete
livreController.search = livreController.rechercherLivre; // alias pour la route search

module.exports = livreController; // exporte le contrôleur pour l'utiliser ailleurs
