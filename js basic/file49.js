
// methods
// function inside objects


function personInfo(){
    console.log(`person name is ${this.firstName} and age is ${this.age}`)
}

    const person1 = {
    firstName : "garima",
    age : 19,
    about : personInfo
    // about : function(){
    //     console.log(`person name is ${this.firstName} and age is ${this.age}`)
    //     console.log(this);
        //basically "this" is a object i.e user.
    }
    const person2 = {
        firstName : "harshit",
        age : 18,
        about : personInfo
    }

    const person3 = {
        firstName : "mohit",
        age : 20,
        about : personInfo
    }
    person1.about();
    person2.about();

    function myFunc(){
        "use strict"
        console.log(this)
    }
    myFunc();



