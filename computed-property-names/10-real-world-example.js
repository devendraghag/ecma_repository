/*
Program: 10 — dynamic report grouping
Difficulty: Real-world / Interview
Feature: Computed Property Names
Concept: dynamic report grouping
What you will learn:
How to use Computed Property Names for this use case.
*/

const region = "west";
const report = { [region]: { sales: 5000 } };
console.log(report.west.sales);

/*
Expected Output:

5000
*/
