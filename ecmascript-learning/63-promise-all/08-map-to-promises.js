/*
Program: 08 — map inputs to Promises
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Promise.all()
Concept: map inputs to Promises
What you will learn:
How to use Promise.all() for this use case.
*/

const ids=[1,2,3]; Promise.all(ids.map(id=>Promise.resolve({id}))).then(v=>console.log(v.length));

/*
Expected Output:

3
*/
