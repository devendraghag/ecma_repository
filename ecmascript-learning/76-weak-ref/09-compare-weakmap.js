/*
Program: 09 — different purpose than WeakMap
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: WeakRef
Concept: different purpose than WeakMap
What you will learn:
How to use WeakRef for this use case.
*/

const obj={}; const ref=new WeakRef(obj); const wm=new WeakMap([[obj,"meta"]]); console.log(Boolean(ref.deref()),wm.get(obj));

/*
Expected Output:

true meta
*/
