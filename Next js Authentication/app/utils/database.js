import mongoose from 'mongoose'


const connectDB=async ()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/Nextjsauthapp");
        console.log("Mongodb connected");
    }catch (error){
        console.log("DB connection error:",error);
    }
    
};
export default connectDB;