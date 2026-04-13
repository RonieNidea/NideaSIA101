const express = require('express')
const cors = require('cors')
const path = require('path')

const app = express()
const port = 3000

app.use(cors())
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))

//DATASET
const NideaSIA101 = [
{
    id: 1,
    name: "ronie",
    course: "BSIT"
},

{
    id: 2,
    name: "miro",
    course: "BSIT"
},

{ 
    id: 3,
    name: "jao",
    course: "BSIT"
},
]
// API ENDPOINTS
// DISPALY ALL STUDENT
app.get('/api/students', (req, res) => {
    res.json(NideaSIA101)
})

// UPLOAD A STUDENT
app.post('/api/students', (req, res) => {
    const { name, course } = req.body;
    const id = NideaSIA101.length + 1;
    const newStudent = { id, name, course };
    NideaSIA101.push(newStudent);

    res.json(201).json({
        message: "Student Added Successfully",
        student: newStudent
    });
});


//START SERVER
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`)
})

