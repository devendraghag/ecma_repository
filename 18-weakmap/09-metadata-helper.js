/*
Program: 09 — metadata helper
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: WeakMap
Concept: metadata helper
What you will learn:
How to use WeakMap for this specific use case.
*/

const meta=new WeakMap(); function mark(obj){meta.set(obj,{processed:true});} const item={}; mark(item); console.log(meta.get(item).processed);

/*
Expected Output:

true
*/
