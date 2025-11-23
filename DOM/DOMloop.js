const navItems = document.querySelectorAll("a");

console.log(navItems.length);

//can't use foreach method to iterate HTML collection

//FOR LOOP -------

// for (let i = 0; i < navItems.length; i++) {
//   //   console.log(navItems[i]);
//   const navItem = navItems[i];

//   navItem.style.backgroundColor = "white";
//   navItem.style.color = "green";
// }

//for of loop ------

// for (let navItem of navItems) {
//   navItem.style.backgroundColor = "white";
//   navItem.style.color = "green";
// }

//forEach loop -----
// navItems = Array.from(navItems);
// navItems.forEach((navItem) => {
//   navItem.style.backgroundColor = "white";
//   navItem.style.color = "green";
// });
