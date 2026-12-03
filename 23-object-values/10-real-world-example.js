/*
Program: 10 — business total
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Object.values()
Concept: business total
What you will learn:
How to use Object.values() for this specific use case.
*/

const revenueByMonth={jan:1000,feb:1200,mar:800}; console.log(Object.values(revenueByMonth).reduce((a,b)=>a+b,0));

/*
Expected Output:

3000
*/
