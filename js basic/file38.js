
// reduce method

const numbers = [1,2,3,4,5,10];
const sum = numbers.reduce((acculumator,currentValue)=>{
    return acculumator + currentValue;
});

console.log(sum);

// example 2

const userCart  = [
    {productId : 1, productName : "mobile", price : 50000},
    {productId : 2, productName : "tv", price : 20000},
    {productId : 3, productName : "laptop", price : 30000},
]

const totalAmount = userCart.reduce((totalPrice , currentProduct)=>{
    return totalPrice+currentProduct.price;
},0);

console.log(totalAmount);