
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





// async function test(){
//     console.log(10); // This prints immediately
//     return 10;       // This still returns a Promise
// }
// test();
// console.log(test())





// const p = Promise.resolve("Hello");
// // console.log(p);
// p.then((p)=>{
//     console.log(p)
// })





//then() catch()



// const url = "https://jsonplaceholder.typicode.com/posts";
// fetch(url).then((response )=>{
//     if(!response.ok){   
//         throw new Error("something went wrong......")
//     }
//     return response.json();

    
// }).then((data)=>{
//     // return data[1].title;
//     const titles = data.map(post => post.title) ;
//     return titles;
// }).then((titles)=>{
//     console.log(titles);
// })




//try catch in async await 
const url = "https://jsonplaceholder.typicode.com/postss";

async function fetchData(){
    try {
        const response = await fetch(url);
        const data = await response.json();
        const titles = data.map(post => post.title)
        // return titles;
        console.log(titles)
    } catch (error) {
        console.log("errorrrrr")
        console.log("error here ....")
    }
}
fetchData();