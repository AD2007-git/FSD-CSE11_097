import express from "express";
const port=3000;
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());
let students = [
    { id: 1, name: "Aditya", age: 18, course: "CSE", marks: 94 },
    { id: 2, name: "Aman", age: 19, course: "ECE", marks: 98 },
    { id: 3, name: "Priya", age: 20, course: "IT", marks: 92 }
];
app.get("/", (req, res) => {
    res.send("Welcome to Student Management System");
});

app.post('/new',(req,res)=>{
    let student=req.body;
    // if(students.find(s=> s.id==student.id))
    // {
    //     res.send("Student with given id already exists");
    //     return;
    // }
    // if(!student.id||!student.name||student.age||!student.course||!student.marks)
    // {
    //     res.send("Insufficient data input");
    //     return;
    // }
    students.push(student);
    res.status(201).json({
        message:"Student added successfully",
        student:student
    })
});
app.get('/students',(req,res)=>{
res.status(200).json(students);
});
app.get('/student/:id',(req,res)=>{
    const id=Number(req.params.id);
    let student=students.find(s=>s.id===id);
    if(!student)
    {
        res.status(404).json("Student not found");
        return;
    }
    res.status(200).json(student);
});
app.put('/update_all',(req,res)=>{

});
app.patch('/students/:id',(req,res)=>{
const id=Number(req.params.id);
let student=students.find(s=>s.id===id);
if(!student)
{
    res.status(404).json("Student not found");
    return;
}
Object.assign(student,req.body);
res.status(200).json({
    message:"Student updated successfully",
    student:student 
});
});
app.delete('/student/:id',(req,res)=>{
    const id=Number(req.params.id);
    let index=students.findIndex(s=> s.id===id);
    if(index===-1)
    {
        res.status(404).json("Student not found");
        return;
    }
    students.splice(index,1);
    res.status(200).json("Student deleted successfully");
});

app.listen(3000, () => {
    console.log(`Server running on http://localhost:${port}`);
});