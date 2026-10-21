/*
Program: 01 — strong reference keeps object reachable
Difficulty: Easy
Feature: Weak References
Concept: strong reference keeps object reachable
What you will learn:
How to use Weak References for this use case.
*/

let obj = { id: 1 };
const strong = obj;
obj = null;
console.log(strong.id);

/*
Expected Output:

1
*/
