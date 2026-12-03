/*
Program: 09 - lexical isolation
Difficulty: Hard
Feature: Direct and Indirect eval
Edition: ES1+
Concept: lexical isolation
What you will learn:
Evaluate trusted literals while comparing lexical scope with global evaluation. Focus: lexical isolation.
*/

eval("let evalLocal = 1");
console.log(typeof evalLocal);
/*
Expected Output:

undefined
*/
