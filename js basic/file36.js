// map method

const numbers = [2,3,4,5];

// const square = function(number){
//     return number * number;
// }

// const sqnumber = numbers.map(function(number){
//     return number*number;
// });
// console.log(sqnumber);



// using arrow function

const square = numbers.map((number, index)=>{
    return `index : ${index}, ${number*number}`;
});
console.log(square);