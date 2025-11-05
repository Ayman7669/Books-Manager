const express = require("express");
// FIX: Destructuring both separated controller functions
const { getAllBooks} = require("../controller/bookCtrl");

const router = express.Router();

// Route for /books/allBooks
router.get("/allBooks", getAllBooks);

// Route for /books/booksName, using the dedicated controller function
router.get("/booksName",getAllBooks );

module.exports = router;
//36 part-4 bck
