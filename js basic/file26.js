
// arrow functions

// const singHappyBirthday = function(){               //function expression
//     console.log(`happy birthday to you ... !`)
// }
// singHappyBirthday();



// ---> arrow 
const singHappyBirthday = () =>{               //function expression
    console.log(`happy birthday to you ... !`)
}
singHappyBirthday();



// const sumTwoNumbers = function (num1 , num2){                //function expression
//     return num1 + num2;
// }

// const returnValue = sumTwoNumbers(4,4);
// console.log(returnValue);


// ---> arrow
const sumTwoNumbers = (num1 , num2) => {               
    return num1 + num2;
}

const returnValue = sumTwoNumbers(4,4);
console.log(returnValue);


const isEven = (number) => {
    return number % 2 === 0;
}
console.log(isEven(5));



const oddEven = number => number % 2 == 0;
console.log(oddEven(10));


const firstChar = anyStr => anyStr[0];
console.log(firstChar("garima")); 