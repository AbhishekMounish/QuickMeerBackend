import express from "express"
import {createServer} from "node:http";
import { Server } from "socket.io"
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import { connectToSocket } from "./controllers/socketManager.js";


import userRouter from "./routes/user.js";

const app = express();
const server = createServer(app)
const io =connectToSocket(server);

// const io = new Server(server);
app.set("port",(process.env.PORT||8080))
app.use(cors());
app.use(express.json({limit:"50kb"}));
app.use(express.urlencoded({limit:"50kb",extended:true}));

app.use("/api/v1/users",userRouter);



app.get("/" ,(req,res)=>{
    res.send("hii");

})

const start = async ()=>{
    const MongoUrl=process.env.MONGO_URL

    mongoose.connect(MongoUrl).then(()=>{
        console.log("DATABASE IS CONNECTED")
    server.listen(app.get("port"),()=>{
        console.log("LISTENIMG ON PORT 8080");
        
    })
    })
    .catch((err)=>{
        console.log("errpr",err);
    });
}

start();