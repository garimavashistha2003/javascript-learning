// splice method

// start , delete , insert

const myArray = ['item1' , 'item2' , 'item3'];
// myArray.splice(1,1);
// console.log(myArray);

//insert

// myArray.splice(1,0,'inserted item');
// console.log(myArray);

//insertion and deletion together

const ans = myArray.splice(1,2,"inserted item1","insrted item 2");
console.log(ans);