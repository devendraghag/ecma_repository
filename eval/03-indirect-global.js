/*
Program: 03 - indirect global
Difficulty: Easy
Feature: Direct and Indirect eval
Edition: ES1+
Concept: indirect global
What you will learn:
Evaluate trusted literals while comparing lexical scope with global evaluation. Focus: indirect global.
*/

function f() {
    const localOnly = 7;
    return (0, eval)("typeof localOnly");
}
console.log(f());
/*
Expected Output:

undefined
*/
