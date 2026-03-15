import express, { json } from "express";
import client from "./index.js";
const app = express();


async function gettodo(){
    
    if(data){
        return data.json();
    }   
}
app.get("/",async(req,res)=>{
     const cacheddata = await client.get("todos");
     if(cacheddata) return res.json(JSON.parse(cacheddata));

     const response = await fetch("https://jsonplaceholder.typicode.com/todos/");
     const data = await response.json();
     
     await client.set("todos", JSON.stringify(data));
     await client.expire("todos",30);
     console.log(data);
     return res.json(data);
})

app.listen(4000,()=>{
    console.log("Server is running on the port:4000");
})
