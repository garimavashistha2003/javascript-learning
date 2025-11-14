
// nested destructuring

const users = [
    {userId : 1 , name : 'garima' , gender : 'female'},
    {userId : 2 , name : 'alexa' , gender : 'female'},
    {userId : 3 , name : 'wednesday' , gender : 'female'},

]
// const [user1 , user2, user3] = users;
// console.log(user1);

const[{name}, , {gender}] = users;
console.log(name);
console.log(gender);