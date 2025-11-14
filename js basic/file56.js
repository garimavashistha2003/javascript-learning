
// more about prototype

let numbers = [1,2,3];
// console.log(Array.prototype);
console.log(Object.getPrototypeOf(numbers));
// let numbers = new Array(1,2,3);
console.log(numbers);

function hello(){
    console.log("hey...");
}
console.log(hello.prototype);