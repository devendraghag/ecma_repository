/*
Program: 08 - closure too early
Difficulty: Hard
Feature: Temporal Dead Zone
Edition: ES2015
Concept: closure too early
What you will learn:
Observe uninitialized lexical bindings and declaration timing errors. Focus: closure too early.
*/

try {
    const read = () => value;
    read();
    let value = 1;
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

ReferenceError
*/
