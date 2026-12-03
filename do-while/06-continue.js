/*
Program: 06 - continue
Difficulty: Medium
Feature: Do While
Edition: ES3
Concept: continue
What you will learn:
Run a loop body at least once and update its termination condition. Focus: continue.
*/

let n = 0;
do {
    n++;
    if (n % 2) continue;
    console.log(n);
} while (n < 4);
/*
Expected Output:

2
4
*/
