let express = require("express");
let app = express();
app.use(express.json());
let mongoose = require("mongoose");
let studentModel = require("./models/Student");
let path = require("path");
let methodOverride = require('method-override');
let studentRoutes = require("./routes/Studentroutes");

// middlewares
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended : true}));
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));


app.use(methodOverride('_method'));

// database connection
mongoose.connect("mongodb://127.0.0.1:27017/studentDB").then((res)=> {
    console.log("connection is established")
}).catch((e)=> {
    console.log("error");
});

// let s1 = new studentModel({
//     name:"abhi",
//     age: 20,
//     course:"CSE",
// }).save().then((res)=> {
//     console.log(res)
// }).catch((e)=> {
//     console.log("error");
// })
// insert the multiple data here
//  studentModel.insertMany([
//     {
//     name:"abhi",
//     age: 20,
//     course:"CSE",
// },
// {
//     name:"abhi",
//     age: 20,
//     course:"CSE",
// },
// {
//     name:"abhi",
//     age: 20,
//     course:"CSE",
// }
// ]);


let port = 5000;

app.use("/",studentRoutes);

// app.use("/",studentRoutes);
app.get("/datarender",async(req,resp)=> {
    let data =await studentModel.find({});
    // for(let std of data) {
    //     console.log(std.name);
    // }
    // console.log(data);
    resp.render("sample.ejs",{data});
});

// add the data into the database throgh the form
app.get("/addData",(req,resp)=> {
    resp.render("studentForm.ejs");
});

app.post("/studentAddRoute",(req,resp)=> {
    let {name,age,course} = req.body;
    let s1 = new studentModel({
        name : name,
        age : age,
        course : course
    });
    s1.save().then((res)=> {
        console.log("data is inserted");
    }).catch((e)=> {
        console.log("error");
    })
    console.log(s1);
    
    resp.redirect("/");
    // console.log(name,age,course);
});

// update route
app.get("/edit/:id",async(req,resp)=> {
    let {id} = req.params;
    console.log(id);
    let data = await studentModel.find({_id : id});
    console.log(data);
    resp.render("edit.ejs",{data});

});

app.patch("/edit/:id",async(req,resp)=> {
    let {id} = req.params;
    let {name,age} = req.body;
    let updatedData =await studentModel.findByIdAndUpdate(id,{name : name,age : age},{runValidators : true,new : true});

    console.log(updatedData);

    resp.redirect("/");
});

app.delete("/delete/:id",async(req,resp)=> {
    let {id} = req.params;
    await studentModel.findByIdAndDelete(id);
    resp.send("deleted the data");
});

app.listen(port,()=> {
    console.log(`The server is started at port no. ${port}`);
});