
/* Architectural Pattern - o'zi nima ?

Buni  Inson tanasiga o'xshatish ancha tushunarli bo'ladi 
ya'ni "Architectural  Pattern"- bu Inson tanasining to'liq Suyaklari, to'liq skeleti desak bo'ladi, 
Codelarga bog'laydigan bo'lsak Bu Bir Loyihani To'liq holati desak bo'ladi, Agar Backend misolida ko'rsak 
Architectural  Pattern bu Mashu Bizning Backendimizning To'liq holati desak bo'ladi, U ko'plab ko'dlardan Tashkil topgan
Va yana shunday Gaplar bor Biz  bilamiz asosan Frameworklar Backendnin ishlatovchi kodlar Xisoblanadi, biz shu
 Framaeworklarni Tom ma'noda shu "Architectural  Pattern" desak manmcha To'g'ri bo'ladi
bu Insonning To'liq Skeleti ya'ni 
*/


/*
"Architectural  Pattern" - turlari:
MVC(Model View Controller), DI(Dependency Injection), MVP(Model View Presenter)


*/








/* Design Pattern Nima ? 

Design Pattern - Bu agar biz Architectural Pattern ni Inson tanasiga O'xshatgan bo'lsak, 
Endi Design Pattern bu O'sha tananning ma'lum bir Qismlari xisoblanadi, Va ular faqat bitta Maqsadda Ishlaydi, Ko'p maqsadli bo'lmaydi, 
Misol uchun  qo'limiz faqat Biror nimalarni ushlash uchun, U faqat shu Maqsadda ishlatiladi, 
Endi Ko'dlaarga Bog'laydigan Bo'lsak Biz ko'rdik, "Express" frameworkimizni ichida 
app.use(expressPackage.json() ); shunaqa Ko'd yozgan edik 
Uning ichidagi "expressPackage.json()" bu shu design pattern xisoblanadi ya'ni Faqat bitta maqsadgan 
qaratilgan, bitta ishni qiladi, Bu Ko'dni qiladigan ishi 
Json formatda Kelyatgan Requestlarni "app.post" ning req body sida ko'rinishini ta'minlaydi, Uning vazifasi shu 
Ya'ni u faqat mashu ishga Mo'ljallnilgan
Demak Design Patternlar faqat shu Bitta maqsadda ishlaydigan, bitta ishni qiladigan Ko'dlar xisoblanadi.

*/



/* Design Patternlar turlari :
Middleware, Decorator

*/






import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import app from "./app";

mongoose
.connect(process.env.MONGO_URL as string, {})
.then((data) => {
  console.log("MongoDB connection succeed");
  const PORT = process.env.PORT ?? 3003;
  app.listen(PORT, function () {
    console.info(`The server is running successfully on port: ${PORT}`);
    console.info(`Admin project on http://localhost:${PORT}/admin \n`);
  });
})
.catch((err) => console.log("ERROR on connection MongoDB", err));


