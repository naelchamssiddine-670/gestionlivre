const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");

const sequelize = new Sequelize(
    dbConfig.BD,
    dbConfig.USER,
    dbConfig.PASSWORD,
    {
        host: dbConfig.HOST,
        dialect: dbConfig.dialect
    }
);

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import du modèle Livre
db.livres = require("./User.js")(sequelize, Sequelize);

module.exports = db;