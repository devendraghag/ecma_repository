/*
Program: 03 - typeof tdz
Difficulty: Easy
Feature: Temporal Dead Zone
Edition: ES2015
Concept: typeof tdz
What you will learn:
Observe uninitialized lexical bindings and declaration timing errors. Focus: typeof tdz.
*/

try {
    console.log(typeof value);
    let value = 1;
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

ReferenceError
*/
