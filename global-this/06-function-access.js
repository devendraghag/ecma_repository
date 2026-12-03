/*
Program: 06 - function access
Difficulty: Medium
Feature: globalThis
Edition: ES2020
Concept: function access
What you will learn:
Access the global object consistently while distinguishing local and module bindings. Focus: function access.
*/

function read() {
    return globalThis.Math === Math;
}
console.log(read());
/*
Expected Output:

true
*/
