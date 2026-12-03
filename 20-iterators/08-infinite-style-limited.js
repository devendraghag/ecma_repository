/*
Program: 08 — iterator with controlled consumption
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Iterators
Concept: iterator with controlled consumption
What you will learn:
How to use Iterators for this specific use case.
*/

function counter(){let n=0; return{next(){return{value:++n,done:false};}};} const it=counter(); console.log(it.next().value,it.next().value,it.next().value);

/*
Expected Output:

1 2 3
*/
