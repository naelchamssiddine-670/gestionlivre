const express = require("express");
const methodOverride = require("method-override");
const cors = require("cors"); // ← AJOUT

const accueilRoute = require("./routes/accueilRoutes");
const db = require("./models");

const app = express();

// ← AJOUT : autoriser React (port 5173) à appeler le backend
app.use(cors({ origin: "http://localhost:5173" }));

// Views (on garde au cas où)
app.set("views", "./views");
app.set("view engine", "ejs");

// Middlewares
app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(methodOverride("_method"));

// Sync DB
db.sequelize.sync()
    .then(() => console.log("✅ DB synchronisée"))
    .catch(err => console.log("❌ Erreur DB :", err.message));

// Routes
app.use("/", accueilRoute);

module.exports = app;