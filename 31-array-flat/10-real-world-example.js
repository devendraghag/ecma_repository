/*
Program: 10 — normalize nested categories
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array.flat()
Concept: normalize nested categories
What you will learn:
How to use Array.flat() for this specific use case.
*/

const departments=[{teams:[["A","B"],["C"]]},{teams:[["D"]]}]; const people=departments.map(d=>d.teams).flat(2); console.log(people.join(","));

/*
Expected Output:

A,B,C,D
*/
