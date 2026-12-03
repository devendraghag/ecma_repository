/*
Program: 07 — pairs into lookup
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Object.fromEntries()
Concept: pairs into lookup
What you will learn:
How to use Object.fromEntries() for this specific use case.
*/

const pairs=[["page","1"],["size","20"]]; const params=Object.fromEntries(pairs); console.log(params.size);

/*
Expected Output:

20
*/
