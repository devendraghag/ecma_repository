/*
Program: 08 — computed Symbol key
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Computed Property Names
Concept: computed Symbol key
What you will learn:
How to use Computed Property Names for this use case.
*/

const s=Symbol("id"); const obj={[s]:123}; console.log(obj[s]);

/*
Expected Output:

123
*/
