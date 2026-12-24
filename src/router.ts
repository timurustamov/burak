

import  express from "express";
const router = express.Router();
import memberController from "./controllers/member.controller";


router.get("/", memberController.goHome );

router.get("/Login", memberController.goLogin);

router.get("/SignUp", memberController.goSignUp);



export default router;




