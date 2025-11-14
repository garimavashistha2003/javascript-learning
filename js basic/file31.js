
//default parameters 

// function addTwo(a,b=0){
//     return a+b;
// }
// const ans = addTwo(4,12);
// console.log(ans);


// rest parameters

function myFunc(a,b,...c){
    console.log(`a is ${a}`);
    console.log(`b is ${b}`);
    console.log(`c is` , c);
}
myFunc(1,2,3,4,5,6,7);
