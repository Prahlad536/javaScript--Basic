// for(let i=0; i<=10; i++){
//     if(i<=4){

//     }
//     console.log(i)
// }

// //4 lai print gardaina
// for(let i=0; i<=10; i++){
//     if(i==4){
//         continue
//     }
//     console.log(i)
// }

// // yesley 4 samako result dinxa break garxa
// for(let i=0; i<=10; i++){
//     if(i==4){
//         break
//     }
//     console.log(i)
// }

//for of loop
//  let arr = [2,5,0,6,4,8]

//  for(let x of arr){
//     if(x==arr[3]){
//         console.log(x)
//     }
//  }


//  let obj={
//     first_name: "sukuna",
//     last_name: "kaisen"
//  }
//  for(let item in obj){
//     console.log(item, obj[item])
//  }

// let testArray = [1,2,3,4,5,6,7,8,9]


// // console.log(testArray.length)

// // console.log(testArray.at(3))
// // console.log(testArray.join("-"))
// // // testArray.pop()
// // console.log(testArray)
// // const result =  testArray.slice(2,5)
// // console.log(result)

// const result2 = testArray.splice(0,3)
// console.log(testArray)


//HOF
// yo xai array ma gardaina 
// let arr = [1,2,3,5,6,7,8,9]
// arr.forEach((item)=>{
//     console.log(item*2)
// })

// // array ma return garxa 
// const mapResult = arr.map((item)=> item*2)
// console.log(mapResult)

// const filterResult= arr.filter((item)=> item>4)
// console.log(filterResult)

// let redArr = [2,4,5]
// const reduceResult = redArr.reduce((previousValue, currentValue)=>{
//     return previousValue+ currentValue
// })
// console.log(reduceResult)

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Filter for even numbers
const evenNumbers = numbers.filter((number)=> {
  return number % 2 === 0;
});
console.log(evenNumbers)