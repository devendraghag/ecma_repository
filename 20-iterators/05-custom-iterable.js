/*
Program: 05 — custom Symbol.iterator
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Iterators
Concept: custom Symbol.iterator
What you will learn:
How to use Iterators for this specific use case.
*/

const range={from:1,to:3,[Symbol.iterator](){let n=this.from,to=this.to; return{next(){return n<=to?{value:n++,done:false}:{done:true};}};}}; console.log([...range].join(","));

/*
Expected Output:

1,2,3
*/
