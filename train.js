
/*
TASK L: 

Shunday function yozing, u string qabul qilsin va string ichidagi hamma 
sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

*/


//  Yechim :

function reverseSentence(Jumla){

  const sozlar = Jumla.toLowerCase().split(" ")
  const list = sozlar.map(soz => soz.split("").reverse().join("") );
  return list.join(" ")
   

}


console.log( reverseSentence(" We LIKE coding ")   )










