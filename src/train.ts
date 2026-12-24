
/*
TASK M: 

Shunday function yozing, u raqamlardan tashkil topgan array qabul
qilsin va array ichidagi har bir raqam uchun raqamni o'zi va hamda 
o'sha raqamni kvadratidan tashkil topgan object hosil qilib, hosil 
bo'lgan objectlarni array ichida qaytarsin.
MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];

*/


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







