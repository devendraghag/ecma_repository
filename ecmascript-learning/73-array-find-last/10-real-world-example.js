/*
Program: 10 — most recent matching event
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array.findLast()
Concept: most recent matching event
What you will learn:
How to use Array.findLast() for this use case.
*/

const events=[{id:1,type:"LOGIN"},{id:2,type:"VIEW"},{id:3,type:"LOGIN"}]; console.log(events.findLast(e=>e.type==="LOGIN").id);

/*
Expected Output:

3
*/
