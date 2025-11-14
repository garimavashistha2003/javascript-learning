//sets
const items = ['item1', 'item2'];
const numbers = new Set([1,2,3]);
// console.log(numbers);
numbers.add(4);
numbers.add(10);
numbers.add(11);
numbers.add(12);
numbers.add(13);
numbers.add(14);
console.log(numbers);
// if(numbers.has(1)){
//     console.log("1 is present");
// }else{
//     console.log("1 is not present");
// }
for(number of numbers){
    console.log(number);
}

const myArray = [1,2,3,3,4,5,6,6];
const uniqueElements = new Set(myArray);
console.log(uniqueElements);
let length = 0;
for(number of uniqueElements){
    length++;
}
console.log(length);
