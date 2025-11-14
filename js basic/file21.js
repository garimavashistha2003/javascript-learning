
// spread operator in array and Object

// in array

const array1 = [1,2,3];
const array2 = [4,5,7];

// const new_array = [...array1];
// const new_array = [...array1 , ...array2];
const new_array = [..."83745698735"];
console.log(new_array);


// in object

const obj1 = {
    key1 : "value1",
    key2 : "value2",
};
const obj2 = {
    key3 : "value3",
    key4 : "value4",
};
const newObj = {...obj1 , ...obj2};
console.log(newObj);