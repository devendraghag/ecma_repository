/*
Program: 07 - Closure retains access
Difficulty: Medium-Hard
Feature: Lexical Scope
Concept: Closure retains access
What you will learn:
A returned function retains access to its enclosing lexical environment after the outer call finishes.
*/

function createGreeting(name) {
    const prefix = "Hello";
    return function () {
        return prefix + ", " + name + "!";
    };
}
const greetAsha = createGreeting("Asha");
console.log(greetAsha());

/*
Expected Output:

Hello, Asha!
*/
