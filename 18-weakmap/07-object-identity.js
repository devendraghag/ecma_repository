/*
Program: 07 — same shape different keys
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: WeakMap
Concept: same shape different keys
What you will learn:
How to use WeakMap for this specific use case.
*/

const wm=new WeakMap(); const a={id:1},b={id:1}; wm.set(a,"A"); console.log(wm.get(b));

/*
Expected Output:

undefined
*/
