

// object destructuring

// const band = {
//     banName : "one direction",
//     favSong : "you and i",
// };

// const banName = band.banName;
// const favSong = band.favSong;
// console.log(banName , favSong);

// const {banName , favSong} = band;
// console.log(favSong);




// objects inside array
// veryy usefull in real world applications....

const users = [
    {userId : 1 , name : 'garima' , gender : 'female'},
    {userId : 2 , name : 'alexa' , gender : 'female'},
    {userId : 3 , name : 'wednesday' , gender : 'female'},

]
// console.log(users);
// for(let user of users){
//     console.log(user);
// }

for(let user of users){
    console.log(user.userId);
}
