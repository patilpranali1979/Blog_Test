const express = require('express');
const { connectDB } = require('./db');
const app = express()
const session = require('express-session');
const router = require('./router/router');
const broute = require('./router/blogRouter');

connectDB()
app.set("view engine","ejs")
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(session({
    secret:"test",
    resave:false,
    saveUninitialized:false

}))

app.use("/",router)
app.use("/",broute)

app.listen(4000,()=>{
    console.log("running");
    
})