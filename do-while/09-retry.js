/*
Program: 09 - retry
Difficulty: Hard
Feature: Do While
Edition: ES3
Concept: retry
What you will learn:
Run a loop body at least once and update its termination condition. Focus: retry.
*/

let attempts = 0,
    success;
do {
    success = ++attempts === 3;
} while (!success && attempts < 5);
console.log(attempts, success);
/*
Expected Output:

3 true
*/
