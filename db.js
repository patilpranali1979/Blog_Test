const mongoose = require('mongoose');

const connectDB = () =>{
 mongoose.connect("mongodb://localhost:27017/test_9").then((result) => {
    console.log("connect");
    
 }).catch((err) => {
    console.log(err);
    
 });   
}

module.exports = {connectDB}