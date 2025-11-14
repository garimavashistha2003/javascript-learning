//

// const user1 = {
//     name : "garima",
//     age : 19,
//     about : function(hobby, favMusician){
//         // console.log(this.name, this.age);
//         console.log(this.name, this.age,hobby,favMusician);
//     }   
// }

// const user2 ={
//      name : "harshit",
//      age : 20,
// }

// user1.about.call(user2,"guitar","mozart");


// ##########

function userInfo(hobby,favBook){
    console.log(this.FName, this.age,hobby,favBook);
}

const user3 = {
    FName : "gimu",
    age : 22,
}

const user4 = {
    FName : "mohit",
    age :23,
}

userInfo.call(user3 , "books" , "its end with us");
userInfo.apply(user3 , ["books" , "its end with us"]);
const func = userInfo.bind(user3,"books","its start with us");
func();
    
