let firstname = "Aakash";
//  {}

function one() {
  let lastname = "kohli";
  console.log(firstname);

  if (2 == "2") {
    var email = "aakash@gmail.com";
    console.log(firstname, lastname);
  }

  //   two();
  //   console.log(email);
}

// console.log(lastname);
// one();

// if (true) {
//   var lastname = "kohli";
//   console.log(firstname);

//   if (true) {
//     var email = "aakash@gmail.com";
//     console.log(firstname, lastname);
//   }

//   console.log(email);
// }

// console.log(lastname);

// let score = 100;

// function logUserMarks() {
//   let score = 90;

//   console.log("inside function: ", score);
// }

// logUserMarks();
// console.log("outside function: ", score);

// this keyword

const user = {
  name: "aakash",
  email: "aakash@gmail.com",

  greet () {
    console.log("inside fn: ", this);
    console.log(`Hello, I am ${this.name} and my email id is ${this.email}`);
  },
};

user.greet();

user.name = "Mayank";
user.greet();

console.log("outside fn: ", this);
