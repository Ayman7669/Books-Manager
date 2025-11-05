const mongoose = require("mongoose");

// schema of products collection basically strucutre

const Schema = mongoose.Schema ; 

const userSchema = new Schema({
    fullname : {type : String , required : true},
    email : {type : String , required : true , unique : true},
    password : {type : String , required : true},
    phone : { type : Number },
    countryCode : { type : String},
    isActive : { type : Boolean , default : false},
    isEmailVerified : { type : Boolean , default : false},

}, {timestamps : true});

//userSchema.index("email", { unique : true });

module.exports = mongoose.model("users", userSchema);