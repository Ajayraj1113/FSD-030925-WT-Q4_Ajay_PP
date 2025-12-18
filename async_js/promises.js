// promise creation
// const promise = new Promise(function (resolve, reject) {
//   // db calling
//   // async task

//   setTimeout(() => {
//     // console.log("hi i am async task!!");

//     let error = true;

//     if (!error) {
//       resolve({ name: "Aakash", isSuccess: true });
//     } else {
//       reject("shakal pasand nhi ayi!!");
//     }
//   }, 3000);
// });

// console.log(promise)

// promise consuming
// promise
//   .then((data) => {
//     // console.log("promise is resolved!!");
//     // console.log(data)
//     return data.name;
//   })
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log("something went wrong", err);
//   });
// .finally(() => {
//   console.log("i will always execute !!");
// });

// async function loadData() {
//   try {
//     const result = await promise;
//     console.log(result);
//   } catch (error) {
//     console.log(error);
//   }
// }

// loadData();

// fetch("https://jsonplaceholder.typicode.com/posts/1")
//   .then(res => res.json())
//   .then(data => console.log(data))
//   .catch(err => console.log(err))

async function getData() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    // console.log(res)
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error(err);
  }
}

getData();