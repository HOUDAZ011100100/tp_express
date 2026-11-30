import mongoose from "mongoose"; 
const bookSchema = new mongoose.Schema({
title: { type: String, required: true, trim: true
},
author: { type: String, required: true, trim: true
},
price: { type: Number, required: true, min: 0
},
published_date: { type: Date, default: Date.now

} ,
category: { type: mongoose.Schema.Types.ObjectId, ref: "Categorie", required: true}//category est une référence à l'identifiant de la catégorie dans la collection Categorie

}); const Book = mongoose.model("Book", bookSchema); export default Book;
