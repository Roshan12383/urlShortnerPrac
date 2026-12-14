import { nanoid } from "nanoid";
import Url from "../model/urlSchema.js";
import QRCode from "qrcode";

export const shortnerUrl=async(req,res)=>{
    try {
        const {originalUrl}=req.body;
        // const urlOriginal= await Url.find(originalUrl);
        if(!originalUrl){
            return res.status(400).json({message:"originalUrl Error"});
        }
        
        const shortUrl = nanoid(8);
        const url = new Url({originalUrl,shortUrl})
        const myUrl = `http://localhost:4001/api/${shortUrl}`
        const qrCode = await QRCode.toDataURL(myUrl);

        await url.save();

        return res.status(200).json({message:"Url Generate",myUrl,qrCode})
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Server Shortner Url Error"})
    }
}



export const ShortUrlRecieve=async(req,res)=>{
   try {
   const {shortUrl} = req.params;
   const url = await Url.findOne({shortUrl});

   if(url){
        url.click++;
        await url.save();
        return res.redirect(url.originalUrl);
   }else{
    return res.status(404).json({message:"URL not found"})
   }
   } catch (error) {
    console.log(error)
    return res.status(500).json({message:"Server shortUrl error",error})
   }

}