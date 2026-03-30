const  express = require('express')

const route = require('./routes/student.route')
const  connect= require("./config/connectdb")
 connect()

const app = express()

app.use(express.json())
app.use('/api/students',route)


app.listen(3000,()=>{
    console.log("server is starting on port number 3000");
    
})



