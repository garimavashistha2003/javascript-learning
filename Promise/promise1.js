let myPromise = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        reject(new Error ("WOOPS ERROR "))
    },1000)
})