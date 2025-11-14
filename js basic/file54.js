

// function createUser(firstName,lastName,age , email , address ){
//     // const user = {};
//     const user = Object.create(createUser.prototype);
//     user.firstName = firstName;
//     user.lastName = lastName;
//     user.age = age;
//     user.email = email;
//     user.address = address;
//     return user;
// }

// createUser.prototype.about = function(){
//     return `${this.firstName} is ${this.age} years old`;
// }

// const user1 = createUser("garima","vashistha",19,"garimavashistha00@gmail.com","haryana");

// console.log(user1.about());



// by using this keyword
function createUser(firstName,lastName,age , email , address ){
    // const user = {};
    const user = Object.create(createUser.prototype);
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.email = email;
    this.address = address;
    
}

createUser.prototype.about = function(){
    return `${this.firstName} is ${this.age} years old`;
}

const user1 = new createUser("garima","vashistha",19,"garimavashistha00@gmail.com","haryana");
console.log(user1);

console.log(user1.about());