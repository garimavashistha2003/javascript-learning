// getters and setters

class Person{
    constructor(firstName , lastName, age){
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }
    get fullName (){
        return`${this.firstName} ${this.lastName}`  
    }
    // setName(){
    //     this.firstName = this.firstName;
    //     this.lastName = this.lastName;
    // }
    set fullName(fullName){
        const[firstName,lastName] = fullName.split(" ");
        this.firstName = firstName;
        this.lastName = lastName;
    }
}
const Person1 = new Person("garima" , "sharma" , 19);
// console.log(Person1.fullName);

// console.log(Person1.firstName);
// console.log(Person1.lastName);
// Person1.setName("harshit" , "vashistha");
// console.log(Person1.firstName);
// console.log(Person1.lastName);

Person1.fullName = "harshit vashistha" ;
console.log(Person1.fullName);