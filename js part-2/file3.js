
// lexical environment and scope chain 

const lastName = "vashistha";
const printName = function(){
    const firstName = "garima";
    console.log(firstName);
    console.log(lastName);
}
printName();