

import {Request, Response}  from "express";
import { T } from "../libs/types/common";



const memberController: T = {}



memberController.goHome = (req: Request, res: Response)=>{
  res.send("Home Page");
}  


memberController.goLogin = (req: Request, res: Response)=>{
  res.send("Login Page");
}  

memberController.goSignUp = (req: Request, res: Response)=>{
  res.send("Sign Up Page");
}




export default memberController;


