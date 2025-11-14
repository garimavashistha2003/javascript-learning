// every method
const numbers = [1,4,6,8,10];
// const ans = numbers.every((number) =>number % 2 === 0 );
// console.log(ans);

// callback funtion ---> true / false (boolean)
// every method -----> true / false

function isEven(number){
    return number % 2 === 0;
}

// const ans = numbers.every(isEven);
// console.log(ans);


// realstic example
const userCart = [
    {productId : 1 , productName : "p1" , price: 30},
    {productId : 2 , productName : "p2" , price: 90},
    {productId : 3 , productName : "p3" , price: 400},
    {productId : 4 , productName : "p4" , price: 70},
    {productId : 5 , productName : "p5" , price: 300},
 
]

const ans = userCart.every((cartItem) =>cartItem.price < 3000);
console.log(ans);
