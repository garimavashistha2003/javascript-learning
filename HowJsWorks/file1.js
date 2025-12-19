// console.log(this);
// console.log(window);
// console.log(firstname);
// var firstname = " garima";
// console.log(firstname);

// EXAMPLE ---- 2

console.log(this);
console.log(window);
console.log(myFunc);
console.log(fullname);
myFunc();
function myFunc() {
  console.log("this is my function");
}
// myFunc();

var firstNmae = "garima";
var lastname = "sharma";
var fullname = firstNmae + " " + lastname;
console.log(fullname);
