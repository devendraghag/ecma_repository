/*
Program: 05 - break
Difficulty: Medium
Feature: Do While
Edition: ES3
Concept: break
What you will learn:
Run a loop body at least once and update its termination condition. Focus: break.
*/

let n = 0;
do {
    if (++n === 2) break;
} while (true);
console.log(n);
/*
Expected Output:

2
*/
