// console.log("SStarted!");

// let i = 0;
// while (i <= 10000000000) {
//   i++;
// }

// let id = setTimeout(() => {
//   console.log("hello Aakash");
// }, 5000);

// console.log(id)

// let intervalId = setInterval(() => {
// //   console.log("hiii");
// }, 1000);

// console.log(intervalId)

// var id = setInterval(function () {
//   console.log("Hello");
// }, 3000); // returns an ID

// clearTimeout(id); // clear the interval
// console.log(id)

// console.log("Ended!!");

var id = setInterval(function () {
  console.log("Hello");
}, 1000); // interval firing every 1s

setTimeout(function () {
  clearInterval(id); // clear the interval
}, 5000); // fire after 5s
