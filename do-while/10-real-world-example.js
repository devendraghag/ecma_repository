/*
Program: 10 - pages
Difficulty: Real-world / Interview
Feature: Do While
Edition: ES3
Concept: pages
What you will learn:
Run a loop body at least once and update its termination condition. Focus: pages.
*/

const pages = [[1, 2], [3]];
let i = 0,
    count = 0;
do {
    count += pages[i++].length;
} while (i < pages.length);
console.log(count);
/*
Expected Output:

3
*/
