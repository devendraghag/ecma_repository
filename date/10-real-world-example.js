/*
Program: 10 - clock local format
Difficulty: Real-world / Interview
Feature: Date and Time
Edition: ES1+
Concept: clock local format
What you will learn:
Local output depends on the host zone and locale; UTC examples remain deterministic..
*/

const d = new Date(0);
console.log(
    Number.isFinite(Date.now()),
    Number.isInteger(d.getHours()),
    typeof d.toLocaleString()
);
/*
Expected Output:

true true string
*/
