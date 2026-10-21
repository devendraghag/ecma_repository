/*
Program: 07 - array
Difficulty: Hard
Feature: Do While
Edition: ES3
Concept: array
What you will learn:
Run a loop body at least once and update its termination condition. Focus: array.
*/

const a = [10, 20];
let i = 0,
    sum = 0;
do {
    sum += a[i++];
} while (i < a.length);
console.log(sum);
/*
Expected Output:

30
*/
