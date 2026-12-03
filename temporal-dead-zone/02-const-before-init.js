/*
Program: 02 - const before init
Difficulty: Easy
Feature: Temporal Dead Zone
Edition: ES2015
Concept: const before init
What you will learn:
Observe uninitialized lexical bindings and declaration timing errors. Focus: const before init.
*/

try {
    console.log(value);
    const value = 1;
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

ReferenceError
*/
