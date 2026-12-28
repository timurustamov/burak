

import {Request, Response}  from "express";
import { T } from "../libs/types/common";
import MemberService from "../models/Member.service";



const restaurantController: T = {}





restaurantController.goHome = (req: Request, res: Response)=>{
  try{
    console.log("goHome");
    res.send("Home Page");
  } catch (err){
    console.log("Error, goHome: ", err)
  }

}  


restaurantController.getLogin = (req: Request, res: Response)=>{
    try{
    console.log("getLogin");
    res.send("Login Page");
  } catch (err){
    console.log("Error, getLogin: ", err)
  }
  
}  

restaurantController.getSignup = (req: Request, res: Response)=>{
  try{
    console.log("getSignup");
    res.send("Sign Up Page");
  } catch (err){
    console.log("Error, getSignup: ", err)
  }
}


/*

Birinchi Standard - Logging Holati, Pagega Kirganda - 1) Console.log natijasi chiqib Tasdiqlashi, 2) Requestni Method Turini/Holatini chiqarib berish "Morgan" package Orqali

1)Console.log natijasi chiqib Tasdiqlashi =>

Bu Terminalga Har Bir Kiryatgan Pagemizni 
Chiqarib olish Holati, Misol uchun Bir Pagega Kirganimizda 
Terminalda Console.log Natijasi chiqadi,
Misol uchun: "/admin"  pagega Kirilganda Terminalda "goHome" chiqadi,
Bu Standard o'zi bizga Nima uchun Kerak, Bu Standard Ko'dimiz Ishlayaptimi yoki Yo'qmi shuni Bilish uchun ishlatiladi
Ya'ni o'sha Pagega Kirganimizda Ushbu Console.log ishlaydi, agar Kirmasa Xatolik Bo'lsa Unda
"Catch" ishlaydi va Error ni ko'rsatadi.


2) Requestni Method Turini/Holatini chiqarib berish "Morgan" package Orqali =>

Biz Ko'rdik Morgan Package Orqali Requestimizni Turini ya'ni U "GETmi" yoki "POSTmi" shuni aniqlay oldik
Va Yana Terminalda Ko'rdikki Bu Morgan Nafaqat Requestni Method Turini Balki yana 
Qaysi URL ga Kirilganligini, Necha Milliy Sekundda Javob chiqyatganligini, Va Status Qanaqa 
Bo'lyatganligini aniqlab beryapti. Va Bu Standard ham Muhim Standard Xisoblanadi.


"\n" -  qanday Ko'd edi ? 
Bu Ko'd Bizga Natijalarni Bir Biri bilan Yopishmasdan turishini, Bir biridan ma'lum bir ma'sofa teparoqda 
uzoqroqda turishini ta'minlaydi.



Bu Tepadegi Ikkalasi "Logging Standards" deb ataladi.





Ikkinchi Standard - "Try/Catch"

Bu mashu Tepadegi "Try/Catch" ko'dlarini ishlatish Holati
Biz Bilamiz "Try/Catch" bu Asynchronous Ko'dlar Xisoblanadi, ya'ni Ushbu Ko'dlar Ma'lum Bir Harakat
Bajarilsa Keyin amalga Oshadi, Ungacha Amalga oshmaydi. Hozir Misol uchun tepadegi Holatimizda
Foydalanuvchi Avval Linkka Kiradi, shundan Keyin "Try" amalga Oshadi, Ungacha Amalga oshmaydi
Bunin ham Biz Bir Muhim Standard Xisoblashimiz Kerak 


*/




export default restaurantController;


