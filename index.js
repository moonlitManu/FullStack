import dotenv from 'dotenv';
import express from 'express'

dotenv.config()
const app = express()

const port = process.env.PORT || 3000
//get method
app.get("/api/jokes",(req, res)=>{
    const joke = [
        {
            id: "one",
            title: "Joke one",
            content: "I am joke one"
        },
        {
            id: "two",
            title: "Joke two",
            content: "I am joke two"
        },
        {
            id: "three",
            title: "Joke three",
            content: "I am joke three"
        }
    ]
    res.send(joke)
})


app.listen(process.env.PORT,()=>{
    console.log(`Example of listening on port ${process.env.PORT}`)
})