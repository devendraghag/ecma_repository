/*
Program: 10 - dispatch alternative
Difficulty: Real-world / Interview
Feature: Direct and Indirect eval
Edition: ES1+
Concept: dispatch alternative
What you will learn:
Evaluate trusted literals while comparing lexical scope with global evaluation. Focus: dispatch alternative.
*/

const actions = { sum: (a, b) => a + b };
console.log(actions.sum(2, 4));
/*
Expected Output:

6
*/
