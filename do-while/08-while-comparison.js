/*
Program: 08 - while comparison
Difficulty: Hard
Feature: Do While
Edition: ES3
Concept: while comparison
What you will learn:
Run a loop body at least once and update its termination condition. Focus: while comparison.
*/

let a = 0,
    b = 0;
while (false) {
    a++;
}
do {
    b++;
} while (false);
console.log(a, b);
/*
Expected Output:

0 1
*/
