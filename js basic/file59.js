
// super keyword

class Animal{
    constructor(name , age){
        this.name = name;
        this.age = age;
    
    }
    eat(){
        return ` ${this.name} is eating `
    }
    isSuperCute(){
        return this.age <= 1;
    }
    isCute(){
        return true;
    }
    }
    // const Animal1 = new Animal("tom" , 2);
    // console.log(Animal1);
    
    
    
    class Dog extends Animal{
        constructor(name,age,speed){
            super(name,age);
            this.speed = speed;
        }
        run(){
            return `${this.name} is running at ${this.speed} kmph`

            //same methods in base class run first
        }
        eat(){
            return `Modified eat ${this.name} is eating` 
        }
        
       
    }
    
    const tommy = new Dog ("tommy" , 4 , 40);
    console.log(tommy);
    console.log(tommy.eat);
    // console.log(tommy.isCute());
    console.log(tommy.run())