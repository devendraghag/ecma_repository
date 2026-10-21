/*
Program: 07 - closure called later
Difficulty: Hard
Feature: Temporal Dead Zone
Edition: ES2015
Concept: closure called later
What you will learn:
Observe uninitialized lexical bindings and declaration timing errors. Focus: closure called later.
*/

const read = () => value;
let value = 9;
console.log(read());
/*
Expected Output:

9
*/
