

const url = "https://jsonplaceholder.typicode.com/posts";
// const whatisthis = fetch(url);
//return promise 
// console.log(whatisthis); 



// fetch(url).then((response )=>{
//     const data = response.json(); 

// }).then((data)=>{
//     console.log(data)
// })

// response.json() ek promise banata hai
// But tumne return data nahi kiya
// Isliye NEXT then ko promise nahi, directly undefined milta hai



// fetch(url).then((response )=>{
//     return response.json(); //promise returned 
// }).then((data)=>{
//     console.log(data)
// })

//Pehla .then() → return response.json()
// Dusra .then() → JSON data receive
//but eske badh .then() lag jayega but undefined aayega bcoz return nahi kiya 
// 2nd .then() me JSON aayega

// Agar 2nd .then() ke baad 3rd .then() lagao → undefined aayega (kyunki 2nd me return nahi tha)
 





// --------------- retrive all post title ---------------
fetch(url).then((response )=>{
    return response.json();
}).then((data)=>{
    // return data[1].title;
    const titles = data.map(post => post.title) ;
    return titles;
}).then((titles)=>{
    console.log(titles);
})



//error block chal jayega -----------------
//catch chalta hai (because tumne throw kiya)

// fetch(url).then((response)=>{
//     if(response.ok){
//         return response.json();
//     }else{
//         throw new Error("something went wrong ")
//     }

    
// }).then((data)=>{
//     console.log(data);
// }).catch((error)=>{
//     console.log("inside catch ")
//     console.log(error);
// })




//mmethod POST main data ko create krna hai .......


// fetch(url,{
//     method: 'POST',
//     body: JSON.stringify({
//       title: 'foo',
//       body: 'bar',
//       userId: 1,
//     }),
//     headers: {
//       'Content-type': 'application/json; charset=UTF-8',
//     },}).then((response)=>{
//     return response.json();

    
// }).then((data)=>{
//     console.log(data);
// }).catch((error)=>{
//     console.log("inside catch ")
//     console.log(error);
// })


//agar error through nhi krenge toh catch  block nahi chalega 