const link = document.querySelector("a");
console.log(link.getAttribute("href").slice(1));

link.setAttribute("href", "http://home.com");
console.log(link.getAttribute("href"));

// const input = document.querySelector(".form-todo input");
// console.log(input.getAttribute("type"));

const formLabel = document.querySelector(".form-group label");
console.log(formLabel.getAttribute("for"));
