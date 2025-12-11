// const todoList = document.querySelector(".todo-list");
// console.log(todoList.children);

// //this method causes performances issues browser render previous data also
// //new elements ko add krne k liye ye use nhi krna
// todoList.innerHTML = todoList.innerHTML + "<li>new todo</li>";

//document.createElement();
//append -- badh me add krega
//prepend -- phle add krega
//remove

// // phle li bnaya fir li k ander jo text dalna hai vo create kiya
// //fir item me text append kraya
// //fir todo - list jo actual class hai usme append kraya newTodoItem
// const newTodoItem = document.createElement("li");
// const newTodoItemText = document.createTextNode("Teach Students ");
// const todoList = document.querySelector(".todo-list");
// newTodoItem.append(newTodoItemText);
// todoList.append(newTodoItem);

//

// // second method hai hum direct textContent use kr skte hai
const newTodoItem = document.createElement("li");
newTodoItem.textContent = "teach Students";
const todoList = document.querySelector(".todo-list");
todoList.append(newTodoItem);

//remove

// const todo1 = document.querySelector(".todo-list li");
// console.log(todo1);
// todo1.remove();

//before
//after

// const newTodoItem = document.createElement("li");
// newTodoItem.textContent = "teach Students";
// const todoList = document.querySelector(".todo-list");

// todoList.after(newTodoItem);
