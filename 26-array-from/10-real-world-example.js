/*
Program: 10 — pagination indexes
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array.from()
Concept: pagination indexes
What you will learn:
How to use Array.from() for this specific use case.
*/

const pages=Array.from({length:4},(_,i)=>({page:i+1,offset:i*20})); console.log(pages.map(p=>p.offset).join(","));

/*
Expected Output:

0,20,40,60
*/
