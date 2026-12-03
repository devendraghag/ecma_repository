/*
Program: 09 - strict compatible
Difficulty: Hard
Feature: globalThis
Edition: ES2020
Concept: strict compatible
What you will learn:
Access the global object consistently while distinguishing local and module bindings. Focus: strict compatible.
*/

function read() {
    "use strict";
    return globalThis.JSON === JSON;
}
console.log(read());
/*
Expected Output:

true
*/
