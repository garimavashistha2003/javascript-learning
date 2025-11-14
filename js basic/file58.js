

// class practice and extend keyword

class Animal{
constructor(name , age){

}
eat(){
    return ` ${this.name} is eating `
}
isSuperCute(){
    return this.age >= 1;
}
isCute(){
    return true;
}
}
const Animal1 = new Animal("tom" , 2);
console.log(Animal1);



class Dog extends Animal{
    // constructor(name , age){

    // }
    // eat(){
    //     return ` ${y=this.name} is eating `
    // }
    // isSuperCute(){
    //     return this.age >= 1;
    // }
    // isCute(){
    //     return true;
    // }
}

const tommy = new Dog ("tommy" , 4);
console.log(tommy.isCute());
consolr.log(tommy);