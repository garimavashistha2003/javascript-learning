// function returning function



// normal function
// function myFunc(){
//     return "a";
// }

// const ans = myFunc();
// console.log(ans);


// func returning function

function myFunc(){
    function hello(){
        console.log("hello world");
    }
    return hello;
}

const ans = myFunc();
console.log(ans);