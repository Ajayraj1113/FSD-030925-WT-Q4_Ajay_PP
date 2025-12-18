// callback function and high order func

function greet(username) {
  console.log(`Hello, ${username}`);
}

function highOrderFunc(params, callback) {
  //   return params;
  let i = 0;
  while (i <= 10000000000) {
    i++;
  }

  callback(params);
}

// let result = highOrderFunc("Aakash", greet);
// console.log(result);

const array = [10, 20, 30, 40, 50];

// for-of loop
// for (const elem of array) {
//  console.log(elem)
// }

const str = "Aakash";
// for (const char of str) {
//   console.log(char);
// }

const obj = {
  id: 1,
  name: "Aakash",
  email: "aakash@gmail.com",
};

// for (const element of Object.keys(obj)) {
//     // console.log(`${element}: ${obj[element]}`)
//     console.log(element)
// }

// for-in loop
// for (const key in obj) {
//   console.log(key);
// }

// for (const key in str) {
//   console.log(key);
// }

// for each loop
let forEachMethod = array.forEach(function (val, idx, arr) {
  //   console.log(val);
  // console.log(idx)
  //   console.log(arr);
  return val * 2;
});

// console.log(forEachMethod); // undefined

// map , filter , reduce
// let mapMethod = array.map((elem, index, array) => {
//   //   console.log(elem);
//   return elem * 2;
// });

// let mapMethod = array.map((elem) => elem * 2);
// console.log(mapMethod) // [some result]

// const words = ["spray", "elite", "exuberant", "destruction", "present"];

// const result = words.filter((word) => word.length > 6);

// console.log(result);
// Expected output: Array ["exuberant", "destruction", "present"]

// reduce
const array1 = [1, 2, 3, 4];

const initialValue = 0;
const sumWithInitial = array1.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, initialValue);

// console.log(sumWithInitial);
// Expected output:

// acc      +    currVal    =    result
// 0        +       1       =      1
// 1        +       2       =      3
// 3        +       3       =      6
// 6        +       4       =      10

// const abcd = {
//   name: "Mayank",
//   talk: function () {
//     console.log(this)
//     console.log(this.name);
//   },

//   speak: () => {
//     console.log(this)
//     console.log(this.name);
//   },
// };


abcd.talk()
abcd.speak()