import express from 'express';

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import categoryRouter from './routes/Categorie_Routes.js';
import bookRouter from './routes/book_Routes.js';
import userRouter from './routes/login_routes.js';
 dotenv.config();//PERMET DE CHARGER LES VARIABLES D'ENVIRONNEMENT DEPUIS LE FICHIER .env

// Creer une application Express
 const app = express();

 // Middleware JSON
 app.use(express.json());

// Route d’accueil
 app.get("/", (req, resp) => {
 resp.send("Bienvenuedans notre API");
 });

 // Routes des livres
 app.use("/api/books", bookRouter);
 app.use("/api/categories", categoryRouter);
 app.use("/api/users", userRouter);
 // Connexion a MongoDB

 mongoose.connect(process.env.URL)
.then(() => { console.log("DB connected");
app.listen(process.env.PORT, () => { console.log("Server is running !!"); });
})
.catch((error) => {
console.log(
"Erreur MongoDB :", error.message
);
});
