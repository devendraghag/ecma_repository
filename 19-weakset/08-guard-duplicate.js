/*
Program: 08 — duplicate processing guard
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: WeakSet
Concept: duplicate processing guard
What you will learn:
How to use WeakSet for this specific use case.
*/

const seen=new WeakSet(); const obj={}; function process(x){if(seen.has(x)) return "skip"; seen.add(x); return "done";} console.log(process(obj),process(obj));

/*
Expected Output:

done skip
*/
