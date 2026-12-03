/*
Program: 05 - shadow outer
Difficulty: Medium
Feature: Temporal Dead Zone
Edition: ES2015
Concept: shadow outer
What you will learn:
Observe uninitialized lexical bindings and declaration timing errors. Focus: shadow outer.
*/

const value = 7;
try {
    {
        console.log(value);
        let value = 2;
    }
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

ReferenceError
*/
