

// functions inside functions

const app = () => {
    const myFunc = () =>{
        console.log("hello from myFunc...")
    }

    const addTwo = (num1,num2) =>{
        return num1 + num2;
    }

    const mul = (num1,num2) => num1 *num2;

    console.log("inside app");
    myFunc();
}
app();
// myFunc(); error
