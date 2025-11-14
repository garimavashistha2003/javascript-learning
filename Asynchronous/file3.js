


//  example 1
// function myfunc(callback){
//     console.log("function is doing some task 1");
//     callback();
// }



// myfunc(() =>{
//     console.log("function is going task 2")
// });


//example 2
function getTwoNumbersAndAdd(num1 , num2 , onSuccess, onFailure){
    if(typeof num1 === "number" && typeof num2 === "number"){
    onSuccess(num1,num2);
    }else{
        onFailure();
    }
}

function addTwoNumbers(num1, num2){
    console.log(num1+num2)
}

function onFailure(){
    console.log("wrong hai")
}

getTwoNumbersAndAdd("3",8,addTwoNumbers, onFailure)



