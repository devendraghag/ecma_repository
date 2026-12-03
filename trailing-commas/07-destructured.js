/*
Program: 07 - destructured
Difficulty: Hard
Feature: Trailing Commas
Edition: ES2017
Concept: destructured
What you will learn:
Use trailing commas in parameters and calls without introducing extra arguments. Focus: destructured.
*/

function f({ id },) {
    return id;
}
console.log(f({ id: 7 },));
/*
Expected Output:

7
*/
