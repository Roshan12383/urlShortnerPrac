import axios from "axios";
import { useState } from "react";

function App(){
  const[originalUrl,setOriginalUrl]=useState("");
  const[shortUrl,setShortUrl]=useState("");

  const serverUrl="http://localhost:4001";
  const handleSubmit=async()=>{
     try {
      const res=await axios.post(serverUrl+"/api/shortner",{originalUrl},{withCredentials:true});
      setShortUrl(res.data);
      setOriginalUrl("");
     } catch (error) {
      console.log(error);
     }
  }
  return(
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-lg w-full">
          <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">URL Shortner</h1>
          <div className="flex flex-col space-y-4">
              <input className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2
                  focus:ring-blue-500 focus:border-blue-500  transition-all duration-300 shadow-sm"
                  type="text" name="originalUrl" value={originalUrl} onChange={(e)=>setOriginalUrl(e.target.value)}/>

              <button type="button"  onClick={handleSubmit}
               className="bg-blue-600 text-white rounded-md py-2 font-semibold
               hover:bg-blue-700 transition-all duration-300 focus:outline-none focus:ring-2 
               focus:ring-blue-400 disabled:bg-gray-400 disabled:cursor-not-allowed">Shorten</button>

              {
                shortUrl && (
                   <div className="mt-6 text-center">
                     <p className="text-lg font-medium">Shortened URL:</p>
                     <a  className="text-blue-500 underline mt-2 " target="_blank"
                     href={shortUrl?.myUrl}>
                      {shortUrl?.myUrl}
                    </a>
                     {shortUrl && <img src={shortUrl.qrCode} alt="qrcode"/>}
                   </div>
                )
              }
          </div>
        </div>
    </div>
  )
}

export default App;