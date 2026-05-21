module.exports = {
    // Parametres principaux de connexion a la base MySQL locale.
    HOST: "localhost",
    USER: "root",
    PASSWORD: "naelchamssiddine@118",
    BD: "maygourmet",
    dialect: "mysql",
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
};