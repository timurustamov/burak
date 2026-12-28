
/* 
Project Standards :

-Logging Standards

-Naming Standards
   function, method, variable => CAMEL case  - goHome
   class => PASCAL                             MemberService
   folder, file => KEBAB
   css => SNAKE                                button_style

-Error Handling

*/











/*
TASK N:

Shunday function yozing, u string qabul qilsin va string palindrom
ya'ni to'g'ri o'qilganda ham, orqasidan o'qilganda ham bir xil o'qiladigan 
so'z ekanligini aniqlab boolean qiymat qaytarsin.

MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;

*/


// Yechim: 


function palindromCheck(Jumla: string){

  const soz = Jumla.toLowerCase();
  const soz2 = Jumla.split("").reverse().join("").toLowerCase();

  if(soz === soz2){
    return true;
  } else{
    return false;
  }


}

console.log( palindromCheck("DAd")  );

console.log( palindromCheck("SOn")  );












/*
TASK M: 

Shunday function yozing, u raqamlardan tashkil topgan array qabul
qilsin va array ichidagi har bir raqam uchun raqamni o'zi va hamda 
o'sha raqamni kvadratidan tashkil topgan object hosil qilib, hosil 
bo'lgan objectlarni array ichida qaytarsin.
MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];




// Yechim:

interface SquareResult{
  number: number;
  square: number;
}

function getSquareNumbers(Nums: number[]): SquareResult[]{
  const doubles = Nums.map(Num => ({ number: Num, square: Num**2 }) );
  return doubles;

}

console.log( getSquareNumbers([ 1,2,3 ]) );







const raqamRoyxat = [1,2,3];

console.log(raqamRoyxat)

console.log( raqamRoyxat[0]  )


*/






/*
const ism : string = "Timur";
console.log(ism)
*/


/*
TASK L: 

Shunday function yozing, u string qabul qilsin va string ichidagi hamma 
sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";




//  Yechim :

function reverseSentence(Jumla){

  const sozlar = Jumla.toLowerCase().split(" ")
  const list = sozlar.map(soz => soz.split("").reverse().join("") );
  return list.join(" ")
   

}


console.log( reverseSentence(" We LIKE coding ")   )


*/







