const express = require("express");

const router = express.Router();

let studentModel = require("../models/Student");

router.get("/home",(req,resp)=> {
    resp.send("home route");
}); 

// router.get("/formDisplay",async(req,resp)=> {
//     let data =await studentModel.find({});
//     // for(let std of data) {
//     //     console.log(std.name);
//     // }
//     // console.log(data);
//     resp.render("sample.ejs",{data});
// });

module.exports = router;


// let express = require("express");

// let router = express.Router;

// router.get("/",callback)