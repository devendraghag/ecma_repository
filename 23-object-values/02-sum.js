/*
Program: 02 — sum numeric values
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Object.values()
Concept: sum numeric values
What you will learn:
How to use Object.values() for this specific use case.
*/

const total=Object.values({a:10,b:20,c:30}).reduce((a,b)=>a+b,0); console.log(total);

/*
Expected Output:

60
*/
