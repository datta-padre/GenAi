require("dotenv").config();
const app = require("./src/app");
const ConnectToDB = require("./src/cinfig/database");

ConnectToDB();


app.listen(3000,()=>{
    console.log("Server run in localhost:3000")
})