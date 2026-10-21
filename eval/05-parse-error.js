/*
Program: 05 - parse error
Difficulty: Medium
Feature: Direct and Indirect eval
Edition: ES1+
Concept: parse error
What you will learn:
Evaluate trusted literals while comparing lexical scope with global evaluation. Focus: parse error.
*/

try {
    eval("const = ;");
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

SyntaxError
*/
