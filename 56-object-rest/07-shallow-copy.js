/*
Program: 07 — rest is shallow
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Object Rest
Concept: rest is shallow
What you will learn:
How to use Object Rest for this use case.
*/

const source={id:1,nested:{x:1}}; const {id,...rest}=source; rest.nested.x=9; console.log(source.nested.x);

/*
Expected Output:

9
*/
