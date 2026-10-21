/*
Program: 02 — sum unlimited values
Difficulty: Easy
Feature: Rest Operator
Concept: sum unlimited values
What you will learn:
How to use Rest Operator for this specific use case.
*/

function sum(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4));

/*
Expected Output:

10
*/
