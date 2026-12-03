/*
Program: 05 — while block
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Block Scope
Concept: while block
What you will learn:
How to use Block Scope for this specific use case.
*/

let count = 0;
while (count < 2) {
    let doubled = count * 2;
    console.log(doubled);
    count++;
}

/*
Expected Output:

0
2
*/
