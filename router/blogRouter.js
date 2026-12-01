const express = require('express');
const { addForm, addBlog, deleteBlog, editForm, editBlog } = require('../controller/blogController');

const broute = express.Router()

broute.get("/add",addForm)
broute.post("/add",addBlog)

broute.delete("/delete/:id", deleteBlog)

broute.get("/edit/:id", editForm)
broute.patch("/edit/:id",editBlog)

module.exports = broute