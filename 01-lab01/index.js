//1.SETUP EXPRESS
const express = require('express');
const cors = require('cors');

//1a. create the express application
const app = express();
//1b. use the JSON middleware so that we can receive JSON requests
app.use(express.json());

// add routes here

app.get('/health', function(req,res){
    res.json({
        "message":"I'm alive"
    })
})

app.listen(3000, function(){
    console.log("Server started");
})