
// FUNCTIONS DECLERATION...

function singHappyBirthday(){
    console.log(`happy birthday to you ... !`)
}

// singHappyBirthday();

function twoPlusFour(){
    // console.log(2+4);
    return 2+4;
}

// twoPlusFour();
// console.log(twoPlusFour());

// function reusable
// function sumTwoNumbers(num1 , num2){
//     return num1 + num2;
// }

// const returnValue = sumTwoNumbers(4,4);
// console.log(returnValue);


function sumThreeNumbers(num1 , num2 , num3){
    return num1 + num2 + num3;
}

const returnValue = sumThreeNumbers(4,4,4);
// console.log(returnValue);

//isEven
//output 1 number
//return ture, false

// function isEven(number){
//     if(number % 2 === 0){
//         return true;
//     }else{
//         return false;
//     }
// }
// console.log(isEven(10));

function isEven(number){
    return number % 2 === 0;
}
// console.log(isEven(10));

function firstChar(anyStr){
    return anyStr[0];
}

console.log(firstChar("abc"));