// param destructuring 
// obeject
//mainly used in react

const person ={
    name : "garima",
    gender : "female",
}

// function getDetails(obj){
//     console.log(obj.name);
//     console.log(obj.gender);
// }

function printDetails({name, gender, age}){
    console.log(name);
    console.log(age);
}
printDetails(person);




