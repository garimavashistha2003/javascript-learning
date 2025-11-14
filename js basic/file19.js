
// how to iterate objects....
//for in loops
//object.keys

const person = {
        name : "garima",
        age : 19,
        gender : "female",
        "person hobbies" : ["guitar", "sleeping" , "listening music"]
    }

    //1 for in loops

    // to get keys

    // for(let key in person){
    //     console.log(key);
    // }


    //to get values

    // for(let key in person){
    //     console.log(person[key]);
    // }

    //to get both key and values 
    // for(let key in person){
    //     console.log(`${key} : ${person[key]}`);
    // }

    //2 objets.keys
    
    // console.log(Object.keys(person));

    for(let key of Object.keys(person)){
        console.log(key);
    }
