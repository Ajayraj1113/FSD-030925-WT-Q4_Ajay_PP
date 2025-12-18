//1 right angled triangle
// *
// * *
// * * *
// * * * *
// * * * * *

for (let i = 1; i <= 5; i++) {
//   console.log("outer loop i: ", i);
    let star = ""

  for (let j = 1; j <= i; j++) {
    // console.log("inner: ", j);
    star += " *"
  }

  console.log(star)
}

//2 inverted right angled triangle
// * * * * *
// * * * *
// * * *
// * *
// *

//3 mirror right angled triangle
//         *
//       * *
//     * * *
//   * * * *
// * * * * *

//4 mirror right angled triangle
// * * * * *
//   * * * *
//     * * *
//       * *
//         *

//5 pyramid
//         *
//       * * *
//     * * * * *
//   * * * * * * *
// * * * * * * * * *

//6 inverted pyramid
// * * * * * * * * *
//   * * * * * * *
//     * * * * *
//       * * *
//         *

// 7 diamond
//         *
//       * * *
//     * * * * *
//   * * * * * * *
// * * * * * * * * *
//   * * * * * * *
//     * * * * *
//       * * *
//         *

// 8
// * * * * *
// *       *
// *       *
// *       *
// * * * * *

// 9
// * * * * *
// * *   * *
// *   *   *
// * *   * *
// * * * * *

// 10
// 1
// 2 2 
// 3 3 3
// 4 4 4 4 
// 5 5 5 5 5

// 11
// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5