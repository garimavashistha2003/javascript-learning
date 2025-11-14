// console.log("hiii")



// const heading1 = document.querySelector(".heading1");
// const heading2 = document.querySelector(".heading2");
// setTimeout(()=>{
//     heading1.textContent = "Heading 1";
//     heading1.style.color = "violet";
//     setTimeout(()=>{
//         heading2.textContent = "Heading 2";
//         heading2.style.color = "red";
//     },1000)
// }, 1000);


// const heading1 = document.querySelector(".heading1");
// const heading2 = document.querySelector(".heading2");


// const heading3 = document.querySelector(".heading3");
// const heading4 = document.querySelector(".heading4");
// setTimeout(()=>{
//     heading1.textContent = "ONE";
//     heading1.style.color = "violet";
//     setTimeout(()=>{
//         heading2.textContent = "TWO";
//         heading2.style.color = "red";
//         setTimeout(()=>{
//             heading3.textContent = "THree";
//             heading3.style.color = "yellow";
//             setTimeout(()=>{
//                 heading4.textContent = "FOUR";
//                 heading4.style.color = "pink";   
//             },1000)

//         },1000)
//     },2000)

// }, 1000);




// const heading1 = document.querySelector(".heading1");
// const heading2 = document.querySelector(".heading2");
// function changeText(element, color , text , time , onSuccesscallback, onFailureCallback){
//     setTimeout(()=>{
//         element.textContent = text;
//         element.style.color = color;
//         if(onSuccesscallback){
//             onSuccesscallback();
//         }else{
//             if(onFailureCallback){
//                 onFailureCallback();
//             }
//         }
//        },time)
// } 




// changeText(heading1,"violet","one",2000,()=>{
//     changeText(heading2,"pink","twoo",2000,()=>{
//         changeText(heading3,"blue","three",2000,()=>{
//             console.log("hello world");
//         },()=>{console.log("heading 3 doesnt exist")} )
//         console.log("hello world");
//     },()=>{console.log("heading 2 doesnt exist")} )
//     console.log("hello world");
// },()=>{console.log("heading 1 doesnt exist")} )


// simulate async function with setTimeout
function doSomething(callback) {
    setTimeout(() => {
        console.log("Step 1: doSomething");
        callback("Result1");
    }, 1000);
}

function doSomethingElse(input, callback) {
    setTimeout(() => {
        console.log("Step 2: doSomethingElse with", input);
        callback("Result2");
    }, 1000);
}

function doThirdThing(input, callback) {
    setTimeout(() => {
        console.log("Step 3: doThirdThing with", input);
        callback("Result3");
    }, 1000);
}

function doFourthThing(input, callback) {
    setTimeout(() => {
        console.log("Step 4: doFourthThing with", input);
        callback("Result4");
    }, 1000);
}

// ---- Pyramid of Doom ----
doSomething(function(result1) {
    doSomethingElse(result1, function(result2) {
        doThirdThing(result2, function(result3) {
            doFourthThing(result3, function(result4) {
                console.log("Final result:", result4);
            });
        });
    });
});

