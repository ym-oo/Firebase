import express from "express";

// +> Express Server Start Up

// third party module from npm
const exapp = express();

// server static file from the 'src' folder
exapp.use(express.static('src'));

//start the express server by define port
exapp.listen(8000,()=>{
    console.log("Server is runing on https://localhost:8000");
});