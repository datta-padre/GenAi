const mongoose = require("mongoose");

async function ConnectToDB(){
    try{

        mongoose.connect(process.env.MONGO_URI);

        console.log("Connect To MongoDB")

    }catch(err){
        console.log("Error",err);
    }
}

module.exports = ConnectToDB;