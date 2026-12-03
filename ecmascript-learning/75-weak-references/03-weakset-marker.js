/*
Program: 03 — WeakSet marker
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Weak References
Concept: WeakSet marker
What you will learn:
How to use Weak References for this use case.
*/

const seen=new WeakSet(); const obj={}; seen.add(obj); console.log(seen.has(obj));

/*
Expected Output:

true
*/
