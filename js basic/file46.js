// Maps

// we can key value pair

// const person = new Map();
// person.set('firstName', "Harshit");
// person.set('age',19);
// person.set(1,"one");
// person.set([1,2,3], 'onetwothree');

// console.log(person);
// console.log(person.get('firstName'));
// for(let key of person.keys()){
//     console.log(key, typeof key);
// }


// for(let key of person){
//     console.log(key);
// }
// for(let [key,values] of person){
//     console.log(key,values);
// }

const person1 = {
    firstNmae : "garima",
    age :19
}
const userInfo = new Map();
userInfo.set(person1, {id:1, gender:"female"});
console.log(userInfo);
console.log(person1.age);
console.log(userInfo.get(person1).id);