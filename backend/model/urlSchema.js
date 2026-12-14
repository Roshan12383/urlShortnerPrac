import mongoose from "mongoose";

const urlSchema=new mongoose.Schema({
   originalUrl:{
    type:String,
    required:true
   },
   shortUrl:{
    type:String,
    unique:true,
    required:true
   },
   click:{
     type:Number,
     default:0
   }
})

const Url=mongoose.model("Url",urlSchema);
export default Url;