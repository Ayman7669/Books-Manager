const express = require("express");

const mongoose = require("mongoose");

const bookRouter = require("./router/bookRouter");

//const productRouter = require("./router/productRouter");

//const userRouter = require("./router/userRouter");

const app = express();

// creating server

app.listen(5000 , () => console.log("server is up and running !"));

mongoose.connect("mongodb://localhost:27017/db1",{ autoIndex : true })
.then(() => console.log("connected to db successfully!"))
.catch((err) => console.log(err));

app.use(express.json());

app.use("/books" , bookRouter);

//app.use("/products" , productRouter);

//app.use("/users" , userRouter);

// it accepts the get request having /books in url

// app.get("/books" , (req , res) => {
//     res.status(200);
//     console.log("book route hit");
//     res.json(books);

// });

// when we use only backslash it accepts all the requests and gives the response

// app.use( "/" ,(req , res) => {
//     res.status(200);
//     res.send("welcome to express JS");

//});

// let books = [ 
//     {
//         id : 1,
//         name : "HTML & CSS" ,
//         price : 200,
//     },
//     {
//         id : 2,
//         name : "javascript" ,
//         price : 400,
//     },
//     {
//         id : 3,
//         name : "backend and node.js" ,
//         price : 800,
//     },

// ]