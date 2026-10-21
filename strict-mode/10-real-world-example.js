/*
Program: 10 - explicit receiver
Difficulty: Real-world / Interview
Feature: Strict Mode
Edition: ES5
Concept: explicit receiver
What you will learn:
Use strict directives to expose errors and prevent accidental implicit behavior. Focus: explicit receiver.
*/

function f() {
    "use strict";
    return this.id;
}
console.log(f.call({ id: 42 }));
/*
Expected Output:

42
*/
