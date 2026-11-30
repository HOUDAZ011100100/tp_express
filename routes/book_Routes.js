import express from "express";

import {
  getAllBooks,
  getBookById,
  addBook,
  deleteBook,
  updateBook
} from "../controllers/booksController.js";

const router = express.Router();
router
  .route("/")

  .get(getAllBooks)
  .post(addBook);
  
router
  .route("/:id")

  .get(getBookById)
  .delete(deleteBook)
  .put(updateBook);
export default router;
