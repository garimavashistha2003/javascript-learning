

// const number = [2,4,5,6,7];

// const isNumberPresent = new Promise((resolve, reject) => {
//     if(number.includes(7)){
//         resolve("3 is present");

//     }else{
//         reject("not present")
//     }
// })

// isNumberPresent.then((message)=>{
//     console.log("promise resolved:"  + message)
// }).catch((error)=>{console.log("promise reject: " + error)})


//function returnig promise 

function isNumberPresent(){
    const number = [2,4,5,6,7];
    return new Promise((resolve, reject) => {
            if(number.includes(10)){
                resolve("3 is present");
        
            }else{
                reject("not present")
            }
        })
}

isNumberPresent().then((message)=>{
    console.log("promise resolved:"  + message)
}).catch((error)=>{console.log("promise reject: " + error)})




//set time out and promise together 


// function myPromise(){
   
//     return new Promise((resolve,reject)=>{
//         const value = false;
//         setTimeout(()=>{
//             if(value){
//                 resolve();
//             }else{
//                 reject();
//             }
//         },2000)
//     })
// }

// myPromise().then(()=>{console.log("resolved")})
// .catch(()=> {console.log("reject ")})


