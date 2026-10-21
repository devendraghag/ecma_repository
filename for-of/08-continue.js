/*
Program: 08 — skip values
Difficulty: Hard
Feature: for...of
Concept: skip values
What you will learn:
How to use for...of for this specific use case.
*/

for (const n of [1, 2, 3, 4]) {
    if (n % 2) continue;
    console.log(n);
}

/*
Expected Output:

2
4
*/
