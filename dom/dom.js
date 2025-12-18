// dom api / dom method
// document.getElementById()
// document.getElementsByTagName()
// document.getElementsByClassName()
// document.querySelector()
// document.querySelectorAll()

let headerTitle = document.getElementById("header-title");
// console.log(headerTitle)
// headerTitle.innerHTML = "<h1>Hello</h1>"
// headerTitle.innerText = "hello"
// headerTitle.textContent = "byeeeeee"

// console.log(headerTitle.innerHTML)
// console.log(headerTitle.innerText)
// console.log(headerTitle.textContent)

headerTitle = document.getElementsByTagName("h1");
// console.log(headerTitle[0].innerHTML)
// console.log(headerTitle[0].innerText)
// console.log(headerTitle[0].textContent)
// headerTitle[0].innerHTML = "hello"
// headerTitle[0].style.color = "#212121"
// headerTitle[0].style.backgroundColor = "#414141"

let title = document.getElementsByClassName("title");
// console.log(title)
// title[0].style.color = "red"
// title[1].style.color = "teal"

// let listItems = document.getElementsByClassName("list-group-item");
// console.log(listItems);

// listItems = Array.from(listItems)
// listItems = Array.isArray(listItems)
// console.log(listItems)

// listItems.forEach((elem, idx) => {
//   if (idx % 2 === 0) {
//     elem.style.backgroundColor = "#8284e0ff";
//     elem.style.color = "#1c055dff";
//   } else {
//     elem.style.backgroundColor = "#d26a6aff";
//     elem.style.color = "#500505ff";
//   }
// });

// let listItems = document.querySelectorAll(".list-group-item")
// // console.log(Array.isArray(listItems))

// listItems.forEach((elem, idx) => {
//   if (idx % 2 === 0) {
//     elem.style.backgroundColor = "#8284e0ff";
//     elem.style.color = "#1c055dff";
//   } else {
//     elem.style.backgroundColor = "#d26a6aff";
//     elem.style.color = "#500505ff";
//   }
// });

let items = document.querySelector("#items");
// // console.log(items)
// console.log(items.childNodes)
// console.log(items.firstChild)
// console.log(items.firstElementChild.parentElement.parentElement)
// console.log(items.firstElementChild.nextElementSibling)
// console.log(items.lastElementChild.previousElementSibling)
// console.log(items.lastElementChild)
// console.log(items.children[0])

// items.addEventListener("mousemove", function (e) {
//   console.log(e);
//   console.log(event.clientX)
//   console.log(event.clientY)

//   document.body.style.backgroundColor = `rgba(${e.clientX / 2}, ${
//     e.clientY / 3
//   }, ${e.clientX / e.clientY})`;
// });


// console.log(items.className)
// items.classList.add("show")
// console.log(items.classList)