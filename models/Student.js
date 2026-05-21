let mongoose = require("mongoose");

let studentSchema = new mongoose.Schema({
    name : {
        type : String,
        require : true,
    },
    age: {
        type: Number,
        required: true
    },

    course: {
        type: String,
        required: true
    }
});

let studentModel = mongoose.model("Student",studentSchema);

module.exports = studentModel;