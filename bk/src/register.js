var mongoose = require("mongoose")

var StdSchema = new mongoose.Schema({
    name:String,
    email:String,
    address:String,
    age:String,
    phone:String
})

var StdModel = mongoose.model("register",StdSchema)
module.exports = StdModel