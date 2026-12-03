/*
Program: 02 — original array stays unchanged
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Array.toSorted()
Concept: original array stays unchanged
What you will learn:
How to use Array.toSorted() for this use case.
*/

const a=[3,1,2]; const b=a.toSorted((x,y)=>x-y); console.log(a.join(","));

/*
Expected Output:

3,1,2
*/
