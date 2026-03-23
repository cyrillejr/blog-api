const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({
    titre: { type: String, required: true },
    contenu: { type: String, required: true },
    auteur: { type: String, required: true },
    categorie: String,
    tags: [String],
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Article", articleSchema);
