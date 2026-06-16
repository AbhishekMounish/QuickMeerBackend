import { Router } from "express";
import express from "express";
import * as userController from "../controllers/usercontroller.js";

const userRouter=express.Router();

userRouter.post("/login",userController.login) 
userRouter.post("/register",userController.register);
userRouter.post("/add_to_activity",userController.addToActivity)
userRouter.get("/get_all_activity/:id",userController.getAllActivity)

export default userRouter;
