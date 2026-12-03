/*
Program: 02 — value/done protocol
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Iterators
Concept: value/done protocol
What you will learn:
How to use Iterators for this specific use case.
*/

const it=["A"][Symbol.iterator](); console.log(JSON.stringify(it.next())); console.log(JSON.stringify(it.next()));

/*
Expected Output:

{"value":"A","done":false}
{"done":true}
*/
