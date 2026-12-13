const express = require('express')
const app = express();
const studentRouter = require('./E9-Router1');
const teacherRouter = require('./E9-Router2');

app.use('/student', studentRouter);
app.use('/teacher', teacherRouter);


app.listen(5000, (req, res) => {
    console.log("Listening on port 3000.......")
})

// URL WORKING ON:

// http://localhost:5000/teacher/profile
// http://localhost:5000/student
// http://localhost:5000/student/profile
// http://localhost:5000/teacher/