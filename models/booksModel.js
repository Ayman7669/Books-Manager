const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const bookSchema = new Schema(
{
    name : { type:String , required:true},
    category :{ type:String , required:true}, // (3) Fixed: 'requied' changed to 'required'
    price :{type: Number , required:true},    // (4) Fixed: 'requied' changed to 'required'
    inStock:{ type: Boolean, required:true},
    stockQty:{ type :Number , default:0 } // (5) Fixed: 'default:false' changed to 'default:0'

},
{ 
    timestamps : true // (6) Fixed: 'timestamps' moved to the options object as the second argument
}
); 

const BookModel = mongoose.model("books",bookSchema);

module.exports = BookModel;