const dns = require("node:dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const mongoose =require('mongoose');

async function connectDB() {
    try{
        await mongoose.connect("mongodb+srv://neeraj:neeraj@budgetwise.1cphs27.mongodb.net/?appName=BUDGETwise");
        console.log("connected to DB");

    }
    catch (error){
        console.log(error);
    }

}

connectDB();

const userschema = new mongoose.schema (
    {
        name
    }
)