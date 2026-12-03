/*
Program: 07 — function expression as key
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Computed Property Names
Concept: function expression as key
What you will learn:
How to use Computed Property Names for this use case.
*/

const makeKey=n=>`item_${n}`; const obj={[makeKey(2)]:"X"}; console.log(obj.item_2);

/*
Expected Output:

X
*/
