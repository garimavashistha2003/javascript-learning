function hello(){
    console.log("hey..there");
}

hello.myOwnProperty = "unique value";
console.log(hello.myOwnProperty);

hello.prototype.abc = "abc";
hello.prototype.sing = function(){
    return `summertime sadnesss`;
}
console.log(hello.prototype.sing());