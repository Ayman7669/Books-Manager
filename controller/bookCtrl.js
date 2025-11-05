// const { response } = require("express");

const BooksModel = require("../models/booksModel");


// let books=[
//     {
//         id: 1,
//         name: "Javascript",
//         price:800,
//     },
//     {
//         id: 2,
//         name: "Backend",
//         price: 400,
//     },
//     {
//         id: 3,
//         name: "Express",
//         price: 900,
//     },
// ];
//we made a books array and made object called getAllBooks
const getAllBooks = async (req,res) =>{
    try {
        const books = await BooksModel.find();
        res.status(200).json(books);
        
    } catch (error) {
        res.status(500).json({ message:"Internal server error!"});
    }
};

const getPaginationBooks = async (req , res) =>{
    try {
        const page = parseInt(req.query.page) || 1;
        const pageSize = parseInt(req.query.pageSize) || 10;
        
        if (page < 1 || pageSize < 1) {
            return res.status(400).json({ message: "Invalid page or pageSize value." });
        }
        
        const skip = (page - 1) * pageSize;
        const books = await BooksModel.find().skip(skip).limit(pageSize);
        const totalRecords = await BooksModel.countDocuments();

        let response = {
            metadata:{
                page,
                pageSize,
                success:true,
                totalRecords,
            }, 
            data : books ,
        };
        res.status(200).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message :"Internal Server Error"});
    }

};

const addBook = async (req,res)=>{
    try {
        const data = req.body;
        
        if (data.stockQty !== undefined) {
             data.inStock = (data.stockQty > 0);
        }

        const book = new BooksModel(data);
        await book.save(); 
        res.status(201).json({ message:"Book Added Successfully!!", book: book.toObject() });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message:"Internal Server Error!!"});
    }
};

const updateBook = async(req,res) =>{
    try {
        const bookId = req.params.id;
        const data = req.body;

        if (data.stockQty !== undefined) {
            data.inStock = (data.stockQty > 0);
        }

        const book = await BooksModel.findByIdAndUpdate(bookId, data,{new :true});
        
        if (!book) {
            return res.status(404).json({ success: false, message: "Book not found!" });
        }
        
        let resp= {success :true , message :"Book updated successfully!", book}; 
        res.status(200).json(resp);
    
    } catch (error) {
        res.status(500).json({message : "Internal server error!"});
    }
};

const deleteBook = async(req,res)=>{
    try {
        const bookId= req.params.id;
        const result = await BooksModel.findByIdAndDelete(bookId);
        
        if (!result) {
            return res.status(404).json({ success: false, message: "Book not found!" });
        }
        
        let resp= {success : true , message :"Book deleted Successfully!"}; 
        res.status(200).json(resp);
    } catch (error) {
        res.status(500).json({message : "Internal server error!"});
    }
};

module.exports = { getAllBooks , addBook ,getPaginationBooks,updateBook , deleteBook };