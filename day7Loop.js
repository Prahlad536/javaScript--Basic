// const hello = [1,3, 5, 7, 9]

// for(let i=1; i<hello.length; i++){
//     console.log(hello[i]*2)
// }


// const double = hello.map((val)=>{
//     return val*2
// })
// console.log(double)

//map, filter, find, reduce--> imp
//find
// const hello = [1,3,5,7]
// const names = ["ram", "sita" , "gita"]

// const result=names.find((item)=>{
//     return item == "sita"
// })
// console.log("here", result)

// const fruits = ["apple", "mango", "orange"]

// const res=fruits.filter((fruit)=>{
//     return fruit==="mango"
// })
// console.log(res)

//filter
// const hello1 = [1,3,5,7, 9, 20]

// const result=hello1.filter((item)=>{
//     return item%2 === 0
// })
// console.log("here", result)

// //reduce
// const total = hello1  .reduce((total,  item)=>{
//     return  total+ item
// }, 0)
// console.log(total)


//reduce
// const cart = [
//     {
//         name: "pc",
//         price: 2200,
//         qty : 3
//     },
//     {
//         name: "mouse",
//         price: 2320,
//         qty: 32
//         },
//         {
//             name: "monitor",
//             price: 33200,
//             qty : 6
//         }
// ]
// const actual = cart.reduce((total, prices)=>{
//     return  total + prices.price*prices.qty
// }, 0)

// console.log(actual)

//destructuring 
const res ={

    body :{
        username : "ramesh",
        email: "ramesh@gmail.com",
        password : "kjbsjfkj"
    }

}
const {username, email, password}=res.body
  

// const nam =console.log(res.body.email)
// const email = console.log(res.body.username)

//Ternary Operator ( ? : )
let marks = 80
let test = marks>40? "pass": "fail"

console.log(test)
