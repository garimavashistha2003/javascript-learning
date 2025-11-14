

// new keyword

function createUser(firstName , age){
    this.firstName = firstName;
    this.age = age;
}

createUser.prototype.about = function(){
    console.log(this.firstName,this.age);
}
const user1 = new createUser("gimu" , 20);
console.log(user1);
user1.about();

// ###############################################

function songs(songName , singer){
    this.songName = songName;
    this.singer = singer; 
}

songs.prototype.about = function(){
    console.log(`${this.songName} is my fav singer  ${this.singer} song`);
}

const sing = new songs("kiki do you love me" , "drake");

console.log(sing);
sing.about();

// agar us object ko vo property apne object k ander na mili toh vo new key word ki help se apne prototype main dhund lega.
