// function area(l, w) {
//   if (l <= 0 || w <= 0) {
//     return "please enter positive number";
//   } else {
//     return l * w;
//   }
// }

// console.log(area(10, 10)); // Output: 50



// function evenodd(a){
// if(a == 0){
//     return `${a} in not a even or odd number`;
// }else if(a%2 == 0){
//     return `${a} is a even number`;
// }else{
//     return `${a} is a odd number`;
// }
// }
// console.log(evenodd(0));

// function evenodd2(a){
    
//     return a%2 == 0 ? "even" : "odd";
// }

// console.log(evenodd2(0));

// function findSmallNum(a, b, c){
//     if(a < b && a < c){
//         return "a is small number"
//     }else if(b < a && b < c){
//         return "b is small number"
//     }else if(c < a && c < b){
//         return "c is small number"
//     }else{
//         return "3 numberi s equal"
//     }
// }

// console.log(findSmallNum(-50, -50, -50));

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("একটা সংখ্যা লিখো: ", function(num) {
  console.log("তুমি লিখেছো:", num);
  rl.close();
});
