/*
Program: 05 — weak cache entry
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: WeakRef
Concept: weak cache entry
What you will learn:
How to use WeakRef for this use case.
*/

const obj={id:2}; const cache=new Map([[2,new WeakRef(obj)]]); console.log(cache.get(2).deref()?.id);

/*
Expected Output:

2
*/
