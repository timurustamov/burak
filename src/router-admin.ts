
import  express from "express";
const routerAdmin = express.Router();
import restaurantController from "./controllers/restaurant.controller";

/* Restaurant */


routerAdmin.get("/",restaurantController.goHome );

routerAdmin
.get("/login", restaurantController.getLogin)
.post("/login", restaurantController.processLogin)  // Shunday Uslubda yozish ham mumkin ekan

/* Demak shu Narsa aniq bo'ldiki "Post" methodi Browserda chiqmaydi, 
chunki Browser doim Faqat bitta Request Method Jo'natishi Mumkin
 U ham Bo'lsa Faqat shu "GET" xisoblanadi Xolos. 

 Unda biz Qanday qilib Aynan shu "Postni" Page ko'rinishda chiqarishimiz
mumkin deydigon bo'lsak, Bizga shu yerda "Postman" 
 degan Programma Yordam beradi, U aynan shu "Postni" natijalarini ham Chiqarib bera oladi.
*/
routerAdmin
.get("/signUp", restaurantController.getSignup)
.post("/signUp", restaurantController.processSignup);


export default routerAdmin;



/* Product */ 


/*  User */ 




