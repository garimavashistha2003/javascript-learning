
// class keyword
class createUser{
    constructor(firstName,lastName,age , email , address ){
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.email = email;
    this.address = address;
}
about(){
    return `${this.firstName} is ${this.age} years old`;
}
is18(){
    return this.age >= 18;
}
sing(){
    return "heat waves";
}

}
const user1 = new createUser("garima" , "vashistha" , 19, "garima@gmail.com" , "india");
console.log(user1.lastName);










