let express = require("express");
let app = express();
let PORT = process.env.PORT || 8000;

app.get("/home", (req, res)=>{
    res.json({ "message" : "This is a HOME PAGE!"});
})

app.listen(PORT, ()=>{
    console.log("Server started on port : " + PORT);
})