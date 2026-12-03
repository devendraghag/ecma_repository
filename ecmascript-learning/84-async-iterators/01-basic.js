/*
Program: 01 — manual async iterator next
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Async Iterators
Concept: manual async iterator next
What you will learn:
How to use Async Iterators for this use case.
*/

const it={i:0,async next(){this.i++; return this.i<=2?{value:this.i,done:false}:{done:true};}}; it.next().then(r=>console.log(r.value));

/*
Expected Output:

1
*/
