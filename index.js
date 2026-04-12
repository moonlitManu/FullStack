require('dotenv').config()
const express = require('express')
const app = express()

const port = 4000
//get method
app.get("/hello",(req, res)=>{
    res.send("Hello ji, this is your first backend in the node")
})

// another api
 app.get("/login",(req, res)=>{
    res.send("<h1>Pls log in </h1>")
 })

app.listen(process.env.PORT,()=>{
    console.log(`Example of listening on port ${process.env.PORT}`)
})