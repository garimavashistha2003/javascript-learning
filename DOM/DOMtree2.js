// const rootnode = document.getRootNode();

// const htmlElementNode = document.childNodes[0]; //html
// // console.log(htmlElementNode.childNodes); //html child

// const bodyElementNode = htmlElementNode.childNodes[2];
// console.log(bodyElementNode.childNodes[1]);

// const h1 = document.querySelector("h1");
// const div = h1.parentNode;
// const divv = h1.parentElement;
// console.log(div);
// console.log(divv)

// const body = h1.parentNode.parentNode;
// console.log(body)
// body.style.color =  "#fff"
// body.style.backgroundColor = "black"

// console.log(document.body)    //direct body select

// const head = document.querySelector("head");
// console.log(head);
// const title = head.querySelector("title");
// console.log(title.childNodes);

// const div = document.querySelector("div");
// console.log(div.children) //return html collection and children of div
// console.log(div.childNodes)

// const h1 = document.querySelector("h1");
// console.log(h1.parentNode);
// console.log(h1.parentElement);
// console.log(h1.nextSibling);
// console.log(h1.nextElementSibling);

const div = document.querySelector("div");
console.log(div.parentNode);
console.log(div.parentElement);
console.log(div.childNodes);
console.log(div.children);
console.log(div.nextSibling);
const h1 = div.children[0];
console.log(h1);
console.log(h1.nextElementSibling);
console.log(h1.nextSibling);
// const textNode = div.childNodes[0];
// console.log(textNode);
// console.log(textNode.parentElement);
// console.log(textNode.parentNode);

// const head = document.querySelector("head"); //any element node
// console.log(head);
// const title = document.querySelector("title");
// console.log(title);
