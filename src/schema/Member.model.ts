
import mongoose,{Schema} from "mongoose";
import { MemberType, MemberStatus } from "../libs/enums/member.enum";


const memberSchema = new Schema(


  {

    memberType:{
      type: String,
      enum: MemberType,  // Demak shu narsa Aniq bo'ldiki "ENUM" bu aynan talab qilgan qiymatlarni kirituvchi ko'd Xisoblanandi, ya'ni Hozir Misol uchun "RESTAURANT" yoki "USER" sifatida kirish mumkin Loyihaga, ENUM aynan shuni talab qiladi, Boshqa Type bo'yicha kirishni iloji yo'q, ya'ni ENUM shu boshqa type bo'yicha Kirishlikni Ilojsiz qiladi.      
      default: MemberType.USER
    },

    memberStatus:{
      type: String,
      enum: MemberStatus, 
      default: MemberStatus.ACTIVE
    },

    memberNick:{
      type: String,
      index: {unique: true, sparse: true},
      required: true
    },

    memberPhone: {
      type: String,
      index: {unique: true, sparse: true},
      required: true
    },

    memberPassword:{
      type: String,
      select: false, // Nimaga  aynan shu "Select False" ishlamayaptiyu qolgan Talab qilingan qoidalar, Telfon raqam Unique bo'lishi Va Ism Unique bo'lishi ishlayapti, Bu Sign Up holatida ? 
      required: true

    },

    memberAddress:{
      type: String
    },

    memberDesc:{
      type: String
    },


    memberImage:{
      type: String
    },
    

    memberPoints:{
      type: Number,
      default: 0
    }
  
  },


  {timestamps: true}   // Bu Ko'd O'sha Biz bilgan "createdAt" va "updatedAt" larni ko'rsatish uchun qandaydir ma'noda ishlatiladi, ya'ni qaysidir Vaqtda Yangi Ma'lumot qo'shildi / yaratildi Databaseda yoki  qaysidir Vaqtda ma'lumot Update / Edit qilindi, shu holatni chiqarish uchun ishlatilar ekan. 


);




export default mongoose.model("Member", memberSchema);





