/*
Program: 02 - Function-local scope
Difficulty: Easy
Feature: Lexical Scope
Concept: Function-local scope
What you will learn:
A local binding is available inside its function, but not outside it.
*/

function showMessage() {
    const localMessage = "Inside function";
    console.log(localMessage);
}
showMessage();
try {
    console.log(localMessage);
} catch (error) {
    console.log(error.name);
}

/*
Expected Output:

Inside function
ReferenceError
*/
