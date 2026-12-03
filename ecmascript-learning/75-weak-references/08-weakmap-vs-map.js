/*
Program: 08 — WeakMap uses object keys
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Weak References
Concept: WeakMap uses object keys
What you will learn:
How to use Weak References for this use case.
*/

const weak=new WeakMap(), strong=new Map(), key={}; weak.set(key,1); strong.set(key,2); console.log(weak.get(key),strong.get(key));

/*
Expected Output:

1 2
*/
