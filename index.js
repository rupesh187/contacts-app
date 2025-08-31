import express from "express"
const app = express()
import mongoose from "mongoose"

import ContactRoutes from "./routes/contacts-routes.js"
import { connectDB } from "./config/database.js"

const PORT = process.env.PORT

//Database Connection
connectDB()

//Middleware
app.set('view engine', 'ejs')
app.use(express.urlencoded({extended: false}))
app.use(express.static('public'))


//Routes
app.use("/", ContactRoutes)

app.listen(PORT,()=>{
    console.log(`Server Start Successfully on port ${PORT}.`)
})