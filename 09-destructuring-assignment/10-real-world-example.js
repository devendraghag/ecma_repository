/*
Program: 10 — parameter destructuring
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Destructuring Assignment
Concept: parameter destructuring
What you will learn:
How to use Destructuring Assignment for this specific use case.
*/

function printOrder({id,total,customer:{name}}){console.log(`${id}:${name}:${total}`);}
printOrder({id:9,total:500,customer:{name:"Neha"}});

/*
Expected Output:

9:Neha:500
*/
