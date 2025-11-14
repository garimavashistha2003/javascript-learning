//iterables 
// jinpr hum for of loop laga sake
// string , array are iterables

const firstName = "garima";
for(let char of firstName ){
    console.log(char);
}



// array like objects
// length property, access from index
// example string

const items = ["item1", "item2", "item3"];
for(let item of items ){
    console.log(item);
}

const Fname = "harshit";
console.log(Fname.length);
console.log(Fname[2]);