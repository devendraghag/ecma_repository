/*
Program: 07 — nested object values remain objects
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Object.values()
Concept: nested object values remain objects
What you will learn:
How to use Object.values() for this specific use case.
*/

const vals=Object.values({a:{x:1},b:{x:2}}); console.log(vals[1].x);

/*
Expected Output:

2
*/
