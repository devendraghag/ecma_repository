/*
Program: 01 — standalone block
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Block Scope
Concept: standalone block
What you will learn:
How to use Block Scope for this specific use case.
*/

let x = 1;
{
    let x = 2;
    console.log(x);
}
console.log(x);

/*
Expected Output:

2
1
*/
