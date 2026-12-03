/*
Program: 01 - let before init
Difficulty: Easy
Feature: Temporal Dead Zone
Edition: ES2015
Concept: let before init
What you will learn:
Observe uninitialized lexical bindings and declaration timing errors. Focus: let before init.
*/

try {
    console.log(value);
    let value = 1;
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

ReferenceError
*/
