
/* TASK Q:

Shunday function yozing, u 2 ta parametrga ega bo'lib
birinchisi object, ikkinchisi string bo'lsin.
Agar qabul qilinayotgan ikkinchi string, objectning
biror bir propertysiga mos kelsa, 'true', aks holda mos
kelmasa 'false' qaytarsin.

MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
Ushbu misolda, 'model' string, objectning propertysiga mos 
kelganligi uchun 'true' natijani qaytarmoqda */


// Yechim: 


function hasProperty( objSelf: object, objPrpty: string ): boolean{
  const keys = Object.keys(objSelf);
  const javob = keys.includes(objPrpty);
  return javob;

}


console.log(  hasProperty( { name: "BMW", model: "M3" }, "model" )   );










/*
TASK P:

Parametr sifatida yagona object qabul qiladigan function yozing.
Qabul qilingan objectni nested array sifatida convert qilib qaytarsin

MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]

*/


// Yechim: 

/*
function objectToArray(Jumla: object ): any[]{
  const entries = Object.entries(Jumla);
  return entries;
}

console.log( objectToArray( {a: 10, b: 20, c: 30} )   );
*/

/* Entries => Bu Ko'd bizga ham "Keylarni" va ham "Valuelarni" 
olib beruvchi, va Ularni, Har bir Juftlikni Array ichiga solib beruvchi,
va yana Bu Kichik Arraylarni Katta bir tashqi Array ichiga solib beruvchi Ko'd ekan */











/* 
TASK O:

Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
Qolganlari nested bo'lib yoki type'lari number emas.  
*/

// Yechim :  


/*

function calculateSumOfNumbers(Jumla: any[]): number{
  let a = 0;

  for(let i = 0; i < Jumla.length; i++){
    if( typeof Jumla[i] === "number"){
      a = a + Jumla[i]
    }
  }

  return a;

}

console.log( calculateSumOfNumbers( [10, "10", {son: 10}, true, 35] )  );

*/






/* API Turlari:
1- Traditional API
2- Rest API
3- GraphQL API
...

*/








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

/*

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

*/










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







