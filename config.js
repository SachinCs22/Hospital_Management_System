const mongoose=require('mongoose')

const connectDb= async ()=>{
    try{
        mongoose.connect(process.env.MONGO_URI);
        console.log("mongoose is connected");
    }
    catch(err){
        console.log(err);
    }
}
module.exports=connectDb;