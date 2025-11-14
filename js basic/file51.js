// arrow functions

// const user1 = {
//     firstName : "garima",
//     age : 19,
//     about :() => {
//         console.log(this);
//         console.log(this.firstName,this.age);
//     }
// }
// user1.about.call(user1);


// create function to create multiple objects
const userMethods = {
    about : function(){
        return `${this.firstName} is ${this.age} years old`;
    },
    is18 : function(){
        return this.age >= 18;
    }
}

function createUser(firstName,lastName,age , email , address ){
    
    const user = Object.create(userMethods);
    user.firstName = firstName;
    user.lastName = lastName;
    user.age = age;
    user.email = email;
    user.address = address;
    user.about = userMethods.about;
    user.is18 = userMethods.is18; 
    return user;
}
const user1 = createUser("garima","vashistha",19,"garimavashistha00@gmail.com","haryana");
console.log(user1);



