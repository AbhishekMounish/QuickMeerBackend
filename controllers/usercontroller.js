import { User } from "../models/usermodel.js";
import bcrypt from "bcrypt";
import httpStatus from "http-status";
import jwt from "jsonwebtoken";
import { Meeting } from "../models/meetingmodel.js";

export const register=async (req,res)=>{
    const {name,username,password}=req.body;
    try{
          const user = await User.findOne({username});
        if(user){
             return res.status(httpStatus.FOUND).json({
                message: "User already exists",
            });
        }

        const salt= await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);

        const newUser= new User({
            name,
            username,
            password:hashedPassword,
        })

        await newUser.save();

     res.status(httpStatus.CREATED).json({
  message: "User Registered Successfully",
});



    }catch(err){
        console.error("error in register",err);
    }


}

export const login= async (req,res)=>{
    let {username,password}=req.body;

    if(!username||!password){
       return  res.status(400).json({
            message:"Incomplete credentials"
        })
    }
    try{
        const user = await User.findOne({username});
        if(!user){
           return  res.status(httpStatus.NOT_FOUND).json({
                message:"user not found"
            })
        }
        const ismatch=await bcrypt.compare(password,user.password);
        
        if(!ismatch){
            return res.status(400).json({
                message: "Invalid credentials",
            });
        }
        const token =jwt.sign({id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"1h"}
        )
          return res.status(httpStatus.OK).json({
            token,
            userId: user._id,
            name: user.name,
            username: user.username,
            message: "Successfully Login",
        });

  


    }catch(err){
        console.error("error in Login",err); 
        return res.status(500).json({
            message: "Server Error",
        });

    }

}
 export const addToActivity=async (req,res)=>{
    let {id,meeting_code}=req.body;

    try{
        const user=await User.findById(id);
        const newMeeting =new Meeting({
            user_id:user.username,
            meetingCode: meeting_code,
        })
        await newMeeting.save();
         res.status(httpStatus.CREATED).json({message:"added to history"})

    }catch(e){
        res.json({ message:`something went wrong ${e}`});
    }

    
 }
 export const getAllActivity=async (req,res)=>{
    let {id}= req.params;

    try{
        const user = await User.findById(id);
        const meeting = await Meeting.find({user_id:user.username}).sort({ date: -1 });
        res.json(meeting);
    }catch(e){
        res.json({message:`something went wrong :${e}`})
    }

    
 }

