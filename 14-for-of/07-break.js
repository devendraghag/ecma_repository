/*
Program: 07 — early break
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: for...of
Concept: early break
What you will learn:
How to use for...of for this specific use case.
*/

for (const n of [1,2,3,4]) { if(n===3) break; console.log(n); }

/*
Expected Output:

1
2
*/
