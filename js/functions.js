// 1 named function

// function ki definition
function logMe() {
  console.log("started");
  let username = "Aakash";
  console.log(username);
}

// function calling / invoke
// logMe()
// logMe()
// logMe()
// logMe()
// logMe()
// logMe()

// function printRightAngledTriangle(line){
//     for(let i= 1 ; i<= line; i++){
//         let star = ""

//         for(let j = 1; j <= i; j++){
//             star += " *"
//         }

//         console.log(star)
//     }
// }

// printRightAngledTriangle(7)

// argument
// parameter

function printUsername(username = "Guest") {
  // console.log(username)

  return username;
}

// const result = printUsername("Aakash")
// console.log(result)
// printUsername("Sachin")
// printUsername("Mayank")
// printUsername()
// printUsername("Ajay")

// 2 anonymous function / function expression
const sumOfTwoNumber = function (num1, num2) {
  console.log(num1 + num2);
  //   return num1 + num2;
};

// console.log(sumOfTwoNumber(3, 4));
// sumOfTwoNumber(3, 4)

// 3 arrow function
// const sumOfThreeNumber = (num1, num2, num3) => {
//   console.log(num1 + num2 + num3);
//   //   return num1 + num2;
// };

// sumOfThreeNumber(2, 3, 4);

// const square = (num)=>{
//     return num * num
// }

const square = (num) => {
  return num * num;
}; // explicit return

// const square = num =>  num * num // impicit return

// console.log(square(30))

// iife => immediate invoked funtion expression
// ()()

// (function () {
//   console.log("hi i am iffe one!!");
// })();

// (() => {
//   console.log("hi i am iffe two!!");
// })();

// (function () {
//   console.log("hi i am iffe three!!");
// })();

// (...) rest operator

// function calculatePrice(price1, ...price) {
//   // return price

//   let cartPrice = 9;
//   for (const totalCost of price) {
//     cartPrice += totalCost;
//     // console.log(totalCost)
//   }

//   return cartPrice;
// }

// const totalPrice = calculatePrice(100, 200, 300, 400, 500, 600, 700);
// console.log(totalPrice);
