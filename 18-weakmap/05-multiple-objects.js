/*
Program: 05 — different object identities
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: WeakMap
Concept: different object identities
What you will learn:
How to use WeakMap for this specific use case.
*/

const wm=new WeakMap(); const a={},b={}; wm.set(a,1); wm.set(b,2); console.log(wm.get(a)+wm.get(b));

/*
Expected Output:

3
*/
