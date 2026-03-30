const mongoose= require('mongoose')

async function databaseconnected(params) {
      try{
      await  mongoose.connect("mongodb://localhost:27017/student_crud")
      console.log("connection successfully with mongodb ");
      
      }
      catch(err){
    console.log(err.message);
    
      }
}

module.exports= databaseconnected