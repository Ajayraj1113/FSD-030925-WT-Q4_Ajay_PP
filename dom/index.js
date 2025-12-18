// Add todo

const addTodo = document.getElementById("addForm");
const ulItems = document.getElementById("items");
const filter = document.getElementById("filter");
// console.log(filter)

addTodo.addEventListener("submit", function (e) {
  e.preventDefault();
  // console.log(e)

  let todo = document.getElementById("item").value;
  // console.log(todo)

  let li = document.createElement("li");
  li.className = "list-group-item";
  // console.log(li)

  let btn = document.createElement("button");
  // console.log(btn)
  btn.innerText = "X";
  btn.className = "btn btn-danger btn-sm float-right delete";
  li.appendChild(document.createTextNode(todo));
  li.appendChild(btn);

  ulItems.appendChild(li);

  console.log(li);

  document.getElementById("item").value = "";
});

ulItems.addEventListener("click", function (e) {
  // console.log(e.target.classList.contains("delete"))
  if (e.target.classList.contains("delete")) {
    if (confirm("Are you sure you want to delete!!")) {
      //   console.log(e.target.parentElement.parentElement);
      ulItems.removeChild(e.target.parentElement);
    }
  } else {
    alert("time pass mat karo!!");
  }
});

filter.addEventListener("input", function (e) {
  let searchText = e.target.value.toLowerCase();
  // console.log(searchText)

  let liItems = ulItems.getElementsByTagName("li");
  // console.log(liItems)
  liItems = Array.from(liItems);
  // console.log(liItems)
  liItems.forEach((item, idx) => {
    // console.log(item.firstChild.textContent.toLowerCase().trim().indexOf(searchText) !== -1)

    if (
      item.firstChild.textContent.toLowerCase().trim().indexOf(searchText) !== -1
    ) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});
