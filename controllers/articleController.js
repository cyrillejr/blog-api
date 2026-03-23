const Article = require("../models/Article");

// CREATE
exports.createArticle = async (req, res) => {
    try {
        const article = await Article.create(req.body);
        res.status(201).json(article);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// GET ALL
exports.getArticles = async (req, res) => {
    const articles = await Article.find();
    res.json(articles);
};

// GET ONE
exports.getArticleById = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);
        if (!article) {
            return res.status(404).json({ message: "Article non trouvé" });
        }
        res.status(200).json(article);
    } catch (error) {
        // ICI est la différence : on capture 'error' et on l'affiche
        console.error("ERREUR CRITIQUE Mongoose :", error.message);
        res.status(500).json({ 
            message: "Erreur serveur", 
            cause_reelle: error.message 
        });
    }
};

// UPDATE
exports.updateArticle = async (req, res) => {
    const article = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(article);
};

// DELETE
exports.deleteArticle = async (req, res) => {
    await Article.findByIdAndDelete(req.params.id);
    res.json({ message: "Supprimé" });
};

// SEARCH
exports.searchArticles = async (req, res) => {
    const query = req.query.query;
    const articles = await Article.find({
        $or: [
            { titre: { $regex: query, $options: "i" } },
            { contenu: { $regex: query, $options: "i" } }
        ]
    });
    res.json(articles);
};