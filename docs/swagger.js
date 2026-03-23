const swaggerJSDoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Blog API - TP INF222",
            version: "1.0.0",
            description: "Documentation de l'API de Cyrille"
        },
        servers: [
            {
                url: "http://localhost:5000",
            },
        ],
    },
    // On met les deux chemins possibles pour être sûr
    apis: ["./routes/*.js", "**/routes/*.js"], 
};

module.exports = swaggerJSDoc(options);