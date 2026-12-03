/*
Program: 08 — helper around deref
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: WeakRef
Concept: helper around deref
What you will learn:
How to use WeakRef for this use case.
*/

const obj={name:"A"}; const ref=new WeakRef(obj); const read=r=>r.deref()?.name ?? "missing"; console.log(read(ref));

/*
Expected Output:

A
*/
