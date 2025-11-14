
// find method

const myArray = ["dog", "hello" , "cat", "doggy"];

// function isLength3(string){
//     return string.length === 3;
// }



// const ans = isLength3("dog");
// console.log(ans);

// const ans = myArray.find(isLength3);
// console.log(ans);
const ans  = myArray.find(string => string.length===3);
console.log(ans);

// realistic example
const user = [
    {userId : 1,  userName : "garima"},
    {userId : 2,  userName : "sakshi"},
    {userId : 3,  userName : "sneha"},
    {userId : 4,  userName : "mohit"},
    {userId : 5,  userName : "harshit"},
];
const myUser = user.find((user) => user.userId === 2);
console.log(myUser);