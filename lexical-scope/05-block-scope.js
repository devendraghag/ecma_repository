/*
Program: 05 - Lexical scope in blocks
Difficulty: Medium
Feature: Lexical Scope
Concept: Lexical scope in blocks
What you will learn:
let and const belong to their enclosing block. A nested function can read those bindings.
*/

const region = "global";
{
    const region = "west";
    function showRegion() {
        console.log(region);
    }
    showRegion();
}
console.log(region);

/*
Expected Output:

west
global
*/
