/*
Program: 06 — external private data store
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: WeakMap
Concept: external private data store
What you will learn:
How to use WeakMap for this specific use case.
*/

const data=new WeakMap(); class Counter{constructor(){data.set(this,0);} inc(){data.set(this,data.get(this)+1);} value(){return data.get(this);}} const c=new Counter(); c.inc(); console.log(c.value());

/*
Expected Output:

1
*/
