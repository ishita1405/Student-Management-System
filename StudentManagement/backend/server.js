const express = require("express");
const cors = require("cors");
const student = require("./data/student.json");
const app = express();

//Allow requests from any react frontend
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json())

app.get("/", (req, res) => {
    res.json("Backend Running");

});

app.get("/student", (req, res) => {
    res.json(student);
});

app.get("/student/:id",(req,res)=>{
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id); 

    if(!student) {
        return res.status(404).json({
            message: "Student not found"
        })
    }
    res.json(student);
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});