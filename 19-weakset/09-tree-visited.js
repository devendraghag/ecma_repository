/*
Program: 09 — visited node marker
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: WeakSet
Concept: visited node marker
What you will learn:
How to use WeakSet for this specific use case.
*/

const visited=new WeakSet(); const node={value:1}; visited.add(node); console.log(visited.has(node));

/*
Expected Output:

true
*/
