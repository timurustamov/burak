import  express, {Request, Response}  from "express";
const router = express.Router();

router.get("/", (req: Request, res: Response)=>{
  res.send("Home Page");
}  )

router.get("/Login", (req: Request, res: Response)=>{
  res.send("Login page");
})

router.get("/SignUp", (req: Request, res: Response)=>{
  res.send("Sign up page");
} )


export default router;


