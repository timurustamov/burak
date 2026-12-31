
import  express from "express";
const routerAdmin = express.Router();
import restaurantController from "./controllers/restaurant.controller";

/* Restaurant */


routerAdmin.get("/",restaurantController.goHome );

routerAdmin
.get("/login", restaurantController.getLogin)  // Demak Bu "get" bo'lganligi uchun "Login" pagega Boradi, ahamiyat beramiz Pagega olib borib beradi xolos, ya'ni Login Ko'rinishi tushirilgan Htmlning Form ko'di bor bo'lgan Page ga O'tadi.
.post("/login", restaurantController.processLogin)  //  Bu esa "post" bo'lganligi uchun O'sha biz aytgan Htmlning Login form ko'rnishidagi  Joyda Foydalanuvchi Ma'lumotlarini Yozadi, shunday keyin shu "Post" asosida (o'rtada Controller va Model bor) Database dan Bu Foydalnuvchini yozgan Ma'lumotlarini Database dagi holat bilan tekshiradi, va agar Ma;lumotlar Mos kelsa Foydalanuvchi Website ga bemalol Kira Oladi.      Shunday Uslubda yozish ham mumkin ekan

/* Demak shu Narsa aniq bo'ldiki "Post" methodi Browserda chiqmaydi, 
chunki Browser doim Faqat bitta Request Method Jo'natishi Mumkin
 U ham Bo'lsa Faqat shu "GET" xisoblanadi Xolos. 

 Unda biz Qanday qilib Aynan shu "Postni" Page ko'rinishda chiqarishimiz
mumkin deydigon bo'lsak, Bizga shu yerda "Postman" 
 degan Programma Yordam beradi, U aynan shu "Postni" natijalarini ham Chiqarib bera oladi.
*/
routerAdmin
.get("/signUp", restaurantController.getSignup)  // Demak Bu "get" bo'lganligi uchun "Signup" pagega Boradi, ahamiyat beramiz Pagega olib borib beradi xolos, ya'ni SignUp Ko'rinishi tushirilgan Htmlning Form ko'di bor bo'lgan Page ga O'tadi.
.post("/signUp", restaurantController.processSignup); //  Bu esa "post" bo'lganligi uchun O'sha biz aytgan Htmlning SignUp form ko'rnishidagi  Joyda => Foydalanuvchi, User o'zini Ma'lumotlarini Yozadi, shundan keyin shu "Post" asosida (o'rtada Controller va Model bor) Database ga Yoziladi.     Shunday Uslubda yozish ham mumkin ekan



export default routerAdmin;



/* Product */ 


/*  User */ 




