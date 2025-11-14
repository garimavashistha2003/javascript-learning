

//promise resolve 

// const myPromise = Promise.resolve(5);
// myPromise.then((value)=>{console.log(value)})


function myPromise(){
    return new Promise((resolve,reject)=>{
        resolve("foo");
        
    })
}

myPromise().then((val)=>{
    console.log(val);
    val = val + "bar";
    return val;
}).then((val)=>{console.log(val)})

//then() return promise