/*
Program: 10 - inspection not execution
Difficulty: Real-world / Interview
Feature: Function toString
Edition: ES2019
Concept: inspection not execution
What you will learn:
Inspect function source while distinguishing native or bound placeholders. Focus: inspection not execution.
*/

const f = (n) => n + 1;
console.log(typeof f.toString(), f(4));
/*
Expected Output:

string 5
*/
