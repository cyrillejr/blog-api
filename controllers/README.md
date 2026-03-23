#  Blog API - Backend (Node.js + MongoDB)

   Description

Cette API REST permet de gérer les articles d’un blog.
Elle permet de créer, lire, modifier, supprimer et rechercher des articles.

---

 Technologies utilisées

* Node.js
* Express.js
* MongoDB (Mongoose)
* Swagger (documentation API)
* Nodemon (développement)

---

 Installation
 1. Cloner le projet

```bash
git clone https://github.com/ton-username/blog-api.git
cd blog-api


2. Installer les dépendances

```bash
npm install
```

3. Configurer les variables d’environnement

Créer un fichier `.env` à la racine :

```env
MONGO_URI=mongodb://127.0.0.1:27017/blog
```

---

 Lancer le serveur

```bash
npm run dev
```

Le serveur démarre sur :

```
http://localhost:5000
```


   Endpoints API
 🔹 Créer un article

* **POST** `/api/articles`

```json
{
  "titre": "Mon article",
  "contenu": "Contenu ici",
  "auteur": "Nom",
  "categorie": "Tech",
  "tags": ["node", "api"]
}
```

 🔹 Récupérer tous les articles

* **GET** `/api/articles`

---
 🔹 Récupérer un article par ID

* **GET** `/api/articles/:id`

 🔹 Modifier un article

* **PUT** `/api/articles/:id`

```json
{
  "titre": "Titre modifié"
}


🔹 Supprimer un article

* **DELETE** `/api/articles/:id`

 Rechercher des articles

* **GET** `/api/articles/search?query=texte`



   Documentation Swagger

Disponible à l’adresse :

http://localhost:5000/api-docs

 Bonnes pratiques implémentées

* Architecture MVC (Routes, Controllers, Models)
* Utilisation de Mongoose pour MongoDB
* Gestion des erreurs
* Codes HTTP appropriés

 Améliorations possibles

* Authentification JWT
* Validation avancée des données
* Pagination des articles
* Upload d’images


Nom : NGABET KONGUEUN CYRILLE JUNIOR
Filière : Informatique L2
UE : INF222

---

