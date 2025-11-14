// some method

const numbers = [3,13,7,9];
const ans = numbers.some((number) => number % 2 === 0);
console.log(ans);

// fill method

const myArray = new Array(10).fill(-1);
console.log(myArray);

// #####################
//value , start, end

const myArray2 = [1,2,3,4,5,6,7,8,9];
myArray2.fill(0,1,4);
console.log(myArray2);