/*
Program: 04 — manual iterator object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Iterators
Concept: manual iterator object
What you will learn:
How to use Iterators for this specific use case.
*/

const it={i:0,next(){this.i++; return this.i<=2?{value:this.i,done:false}:{done:true};}}; console.log(it.next().value,it.next().value,it.next().done);

/*
Expected Output:

1 2 true
*/
