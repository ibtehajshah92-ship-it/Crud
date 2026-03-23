var mongoose = require("mongoose")
mongoose.connect("mongodb://localhost:27017/muz").then(()=>{
    console.log("Connected")
})