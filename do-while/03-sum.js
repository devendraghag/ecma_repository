/*
Program: 03 - sum
Difficulty: Easy
Feature: Do While
Edition: ES3
Concept: sum
What you will learn:
Run a loop body at least once and update its termination condition. Focus: sum.
*/

let n = 1,
    sum = 0;
do {
    sum += n++;
} while (n <= 4);
console.log(sum);
/*
Expected Output:

10
*/
