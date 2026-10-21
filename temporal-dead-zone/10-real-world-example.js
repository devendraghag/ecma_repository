/*
Program: 10 - class initialization
Difficulty: Real-world / Interview
Feature: Temporal Dead Zone
Edition: ES2015
Concept: class initialization
What you will learn:
Observe uninitialized lexical bindings and declaration timing errors. Focus: class initialization.
*/

try {
    new Order();
    class Order {}
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

ReferenceError
*/
