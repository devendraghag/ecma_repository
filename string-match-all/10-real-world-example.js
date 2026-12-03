/*
Program: 10 - invoice IDs
Difficulty: Real-world / Interview
Feature: String matchAll
Edition: ES2020
Concept: invoice IDs
What you will learn:
Iterate all regex matches with capture groups without manually managing lastIndex. Focus: invoice IDs.
*/

console.log(
    [..."INV-12 INV-34".matchAll(/INV-(\d+)/g)]
        .map((m) => Number(m[1]))
        .reduce((a, b) => a + b, 0)
);
/*
Expected Output:

46
*/
