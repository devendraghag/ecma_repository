/*
Program: 10 — locate latest transaction for correction
Difficulty: Real-world / Interview
Feature: Array.findLastIndex()
Concept: locate latest transaction for correction
What you will learn:
How to use Array.findLastIndex() for this use case.
*/

const tx = [
    { id: 1, type: "PAY" },
    { id: 2, type: "REFUND" },
    { id: 3, type: "PAY" }
];
console.log(tx.findLastIndex((x) => x.type === "PAY"));

/*
Expected Output:

2
*/
