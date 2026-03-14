const mongoose=require("mongoose");

require("dotenv").config();

const connectwithDb=()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
        console.log("connection successfull");
    })
    .catch((error)=>{
        console.log("mongodb connection error");
        console.log(error);
        process.exit(1);
    });
};

module.exports=connectwithDb;


// then(()=>{
//     console.log("connection successful");
// })
// .catch((error)=>{
//     console.log("MongoDB connection error:");
//     console.log(error);
// });