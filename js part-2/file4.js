
//closure


// function hello(x){
//     const a = "varA";
//     const b = "varB";
//     return function(){
//         console.log(a,b,x);
//     }
// }
// const ans = hello("args");
// ans();


//  ####################################


function myFunction(power){
    return function(number){
        console.log(number ** power);
    }
}

const square = myFunction(2);
const ans = square(3);
console.log(ans);