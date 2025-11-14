// callback functions

// function myfunc(a){
//     console.log(a);
//     console.log("hello world");
// }

// myfunc([1,1,2]);

function myfunc2(){
    console.log("inside my func2");
}

function myfunc(callback){
    callback();
}

myfunc(myfunc2);

