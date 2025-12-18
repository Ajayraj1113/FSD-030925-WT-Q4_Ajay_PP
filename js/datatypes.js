// datatypes => 2 type

// 1 Primitive datatype => 7
// string => "", ''
// number  => 2 to 53
// boolean  => true / false
// null   => standalone value
// undefined => undefined
// bigint  => 12345678909876543212345678
// symbol  => unique


let name = "1234567";
let id = 12
let isLoggedIn = true
let temp = null
let score 
let bigNumber = 1234567890987654321n

// let key1  = Symbol("ajay")
// let key2  = Symbol("ajay")

// console.log(typeof name)
// console.log(typeof(id))

// console.log(typeof temp)

// console.log(null == 0)   // false       false
// console.log(null > 0)    // true        false
// console.log(null >= 0)   // false      true


// 2 Non-Primitive / Reference type
// array, object, function

const arr = [1, 2, 3]

const obj = {
    name: "ajay"
}

function greet (){}

console.log(typeof arr)
console.log(typeof obj)
console.log(typeof greet)