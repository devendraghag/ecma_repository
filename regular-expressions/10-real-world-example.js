/*
Program: 10 - validation
Difficulty: Real-world / Interview
Feature: Regular Expressions
Edition: ES3
Concept: validation
What you will learn:
Use matching, groups, assertions, quantifiers, flags, and stateful global searches. Focus: validation.
*/

const p = /^ORD-\d{4}$/;
console.log(p.test("ORD-0042"), p.test("ORD-X"));
/*
Expected Output:

true false
*/
