

// how javascript works overview 

// console.log(this);
// console.log(window);
// console.log(firstName);
// var firstName = "harshit";
// console.log(firstName);



// what happens to the functionm eclaration

// console.log(this);
// console.log(window);
// console.log(myFunction);
// console.log(fullName);
// function myFunction(){
//     console.log("this is my function");
// }

// var firstName = "harshit";
// var lastName = "sharma";
// var fullName = firstName + " " + lastName;
// console.log(fullName);



// what happened to function expression

console.log(myFunction);
var myFunction = function(){
    console.log("this is my function");
}
console.log(myFunction);