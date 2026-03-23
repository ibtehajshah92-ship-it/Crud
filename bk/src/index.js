require("./connection")
var express = require("express")
var stddata = require("./register")
var cors = require("cors")
var bodyparser = require("body-parser")

var app = express()
app.use(cors())
app.use(bodyparser.json())


app.post("/register",(req ,res)=>{
    stddata.create(req.body).then((s)=>{
        res.send(s)
    })
})


app.get("/register",(req ,res)=>{
    stddata.find().then((s)=>{
        res.send(s)
    })
})

app.delete("/register/:id",(req ,res)=>{
    stddata.findByIdAndDelete(req.params.id).then(()=>{
        res.send("Delete")
    })
})

app.put("/register/:id",(req ,res)=>{
    stddata.findByIdAndUpdate(req.params.id,req.body).then(()=>{
        res.send("Update")
    })
})


app.listen(4000)    
