/*
Program: 02 - direct local
Difficulty: Easy
Feature: Direct and Indirect eval
Edition: ES1+
Concept: direct local
What you will learn:
Evaluate trusted literals while comparing lexical scope with global evaluation. Focus: direct local.
*/

function f() {
    const local = 7;
    return eval("local * 2");
}
console.log(f());
/*
Expected Output:

14
*/
