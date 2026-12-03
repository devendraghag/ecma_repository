/*
Program: 05 — manual async consumption
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Async Iterators
Concept: manual async consumption
What you will learn:
How to use Async Iterators for this use case.
*/

const it={i:0,async next(){return ++this.i<=2?{value:this.i,done:false}:{done:true};}}; (async()=>{let r; while(!(r=await it.next()).done) console.log(r.value);})();

/*
Expected Output:

1
2
*/
