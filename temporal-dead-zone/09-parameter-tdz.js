/*
Program: 09 - parameter tdz
Difficulty: Hard
Feature: Temporal Dead Zone
Edition: ES2015
Concept: parameter tdz
What you will learn:
Observe uninitialized lexical bindings and declaration timing errors. Focus: parameter tdz.
*/

function f(a = b, b = 1) {
    return a;
}
try {
    f();
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

ReferenceError
*/
