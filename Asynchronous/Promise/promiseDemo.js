console.log("script start");
const bucket = ['rice' , 'chops','salt', 'vegetables'];

const friedRicePromise = new Promise((resolve, reject)=> {
    if(bucket.includes("vegetables") && bucket.includes('salt')){
        resolve({value:"friedrice"});
    }else{
        reject("could'nt do it")
    }
})

//produce 

//consume 

//how to comsume 

// .then as a input ek function lega , callback k ander vo value aayegi jo mare promise k resolve hone k badh aayegi 

friedRicePromise.then((myFriedRice)=> {
//jab promise resolve roga 

    console.log("lets eat " , myFriedRice)
 }

 
//jab promise reject hoga 
// (error)=>{console.log(error)}
).catch((error)=>{console.log(error)})

setTimeout(()=>{
    console.log("hello from settime out")
 }, 0)

for(let i = 0; i<= 100; i++){
    console.log(Math.random(),i)
}
console.log("script ends")
