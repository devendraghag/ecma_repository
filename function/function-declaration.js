/*
Program: 01 - Function Declaration
Purpose: Define a normal reusable function with a name.
Concept: Function declarations are hoisted, so they can be called before
their declaration within their scope.
*/

console.log(greet("Asha"));

function greet(name) {
    return `Hello, ${name}!`;
}

console.log(greet("Ravi"));

/*
Expected Output:
Hello, Asha!
Hello, Ravi!
*/
