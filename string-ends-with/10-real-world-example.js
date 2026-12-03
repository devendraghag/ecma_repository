/*
Program: 10 — filename classification
Difficulty: Real-world / Interview
Feature: String.endsWith()
Concept: filename classification
What you will learn:
How to use String.endsWith() for this use case.
*/

const file = "monthly-report.csv";
console.log(file.endsWith(".csv") ? "TABULAR" : "OTHER");

/*
Expected Output:

TABULAR
*/
