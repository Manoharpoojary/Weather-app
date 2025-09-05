import express from  'express'
import bodyParser from 'body-parser'
import axios from 'axios'
import dotenv from 'dotenv';


const app=express();
dotenv.config();

const PORT=process.env.PORT || 3000;
const apiKey = process.env.API_KEY;



app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));

app.get("/",(req,res)=>{
    res.render("index.ejs");
})


app.post("/submit", async(req,res)=>{
    try{
        const city=req.body.city;
        const response=await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`);
        const result=response.data;
        console.log(result);
        res.render("index.ejs",{data:result})
    }
    catch(error){
        res.render("index.ejs",{error:"please enter valid city name"});
        console.error("invalid data");
    }
    
})

app.listen(PORT,()=>{
    console.log( `server listening on port ${PORT}`);
})