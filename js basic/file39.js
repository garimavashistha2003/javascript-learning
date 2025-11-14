// sort method

// it changes the original array

const numbers = [6,7,8,12,300,200];
// numbers.sort();
// console.log(numbers);

numbers.sort((a,b)=>{
    a-b;
});
console.log(numbers);


// real life example

const products = [
    {productId : 1 , productName : "p1" , price: 30},
    {productId : 2 , productName : "p2" , price: 90},
    {productId : 3 , productName : "p3" , price: 400},
    {productId : 4 , productName : "p4" , price: 70},
    {productId : 5 , productName : "p5" , price: 300},
 
]

//low to high 
products.sort((a,b)=>{
    return b.price - a.price;
});

console.log(products);