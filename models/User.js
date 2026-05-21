module.exports = (sequelize, Sequelize) => {

    // Modèle Livre
    const LivreModel = sequelize.define("livre", {

        titre: {
            type: Sequelize.STRING,
            allowNull: false
        },

        auteur: {
            type: Sequelize.STRING,
            allowNull: false
        },

        statusPublication: {
            type: Sequelize.STRING,
            allowNull: false
        }

    });

    // Retour du modèle
    return LivreModel;
};