const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

name:{
    type:String,
    required:[true,"Name required"],
    minlength:[3,"Name must be 3 characters"],
    trim:true
},

age:{
    type:Number,
    required:true,
    min:[1,"Age too small"],
    max:[100,"Age too large"]
},

grade:{
    type:String,
    required:true,
    enum:{
        values:["A","B","C","D","F"],
        message:"Invalid grade"
    }
}

});

module.exports = mongoose.model("Student",studentSchema);