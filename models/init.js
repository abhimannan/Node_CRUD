let mongoose = require("mongoose");

let modelSTD = require("./Student");

// database connection
mongoose.connect("mongodb://127.0.0.1:27017/studentDB").then((res)=> {
    console.log("connection is established")
}).catch((e)=> {
    console.log("error");
});

modelSTD.insertMany([
    {
        name : "vijay",
        age : 20,
        course : "CSE",
    },
    {
        name : "vijay",
        age : 20,
        course : "CSE",
    }
]);

