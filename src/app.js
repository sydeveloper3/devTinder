  const express = require('express');

 const app = express();
 const PORT = 3000;

 app.use('/hello',(req,res)=>{
    res.send("hello is listening") 
 })
 app.use('/',(req,res)=>{
    res.send("app is listening") 
 })
 app.listen(PORT,() =>{
    console.log(`app is listening at port ${PORT}`)
 })