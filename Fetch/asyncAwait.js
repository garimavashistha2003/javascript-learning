
//
// fetch(url).then(response=>{
//     return response.json();
// }).then(data=>{
//     console.log(data);
// })

// const url = "https://jsonplaceholder.typicode.com/posts";

// console.log("script start");
// async function getPost(){
//     const response = await fetch(url);
//     if(!response.ok){
//         throw new Error("something went wrong......")
//     }
//     const data = await response.json();
//     console.log(data);
//     // return data;
// }
// getPost();
// console.log("script ends");




//es moment pr function turant chal jayega or pending promise return kr dega

// const returned = getPost();
// console.log(returned);

// getPost().then((myData)=>{
//     console.log(myData)
// })

// getPost().then((myData)=>{
//     console.log(myData);
// })

async function test(){
    console.log(10); // This prints immediately
    return 10;       // This still returns a Promise
}

test();
// console.log(test())


const p = Promise.resolve("Hello");
// console.log(p);
p.then((p)=>{
    console.log(p)
})
