const express = require("express");
const mongoose = require("mongoose");
const Student = require("./models/Student");

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));

/* ---------- DATABASE ---------- */

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>{
console.error(err);
process.exit(1);
});

/* ---------- ASYNC ERROR WRAPPER ---------- */

const asyncHandler = fn =>
(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);

/* ---------- ID VALIDATION MIDDLEWARE ---------- */

const validateId = (req,res,next)=>{
if(!mongoose.Types.ObjectId.isValid(req.params.id))
    return res.status(400).json({error:"Invalid Student ID"});
next();
};

/* ---------- CREATE ---------- */

app.post("/students", asyncHandler(async(req,res)=>{

if(!req.body.name || !req.body.age || !req.body.grade)
    return res.status(400).json({error:"All fields required"});

const student = new Student(req.body);

await student.save();

res.status(201).json({message:"Student Added"});
}));

/* ---------- READ ---------- */

app.get("/students", asyncHandler(async(req,res)=>{

const students = await Student.find();

res.json(students);

}));

/* ---------- UPDATE ---------- */

app.put("/students/:id",
validateId,
asyncHandler(async(req,res)=>{

const updated = await Student.findByIdAndUpdate(
req.params.id,
req.body,
{new:true,runValidators:true}
);

if(!updated)
    return res.status(404).json({error:"Student Not Found"});

res.json(updated);

}));

/* ---------- DELETE ---------- */

app.delete("/students/:id",
validateId,
asyncHandler(async(req,res)=>{

const deleted = await Student.findByIdAndDelete(req.params.id);

if(!deleted)
    return res.status(404).json({error:"Student Not Found"});

res.json({message:"Deleted Successfully"});

}));

/* ---------- GLOBAL ERROR HANDLER ---------- */

app.use((err,req,res,next)=>{

console.error(err.stack);

if(err.name==="ValidationError")
    return res.status(400).json({error:err.message});

res.status(500).json({error:"Internal Server Error"});

});

/* ---------- SERVER ---------- */

app.listen(5000,()=>{
console.log("Server Running → http://localhost:5000");
});