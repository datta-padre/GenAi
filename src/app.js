var express =  require("express");

var app = express();

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("hiii")
})

const authRoute = require("./routes/auth.routes");

app.use("/api/auth",authRoute);

module.exports = app;