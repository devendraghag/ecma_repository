/*
Program: 03 — descending sort
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Array.toSorted()
Concept: descending sort
What you will learn:
How to use Array.toSorted() for this use case.
*/

console.log([1,3,2].toSorted((a,b)=>b-a).join(","));

/*
Expected Output:

3,2,1
*/
