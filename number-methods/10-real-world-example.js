/*
Program: 10 - quantity validation
Difficulty: Real-world / Interview
Feature: Number Methods
Edition: ES2015
Concept: quantity validation
What you will learn:
Use noncoercive numeric predicates and Number parsing aliases. Focus: quantity validation.
*/

function valid(n) {
    return Number.isSafeInteger(n) && n >= 0;
}
console.log(valid(5), valid(-1), valid(2.5));
/*
Expected Output:

true false false
*/
