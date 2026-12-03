/*
Program: 08 - cycle
Difficulty: Hard
Feature: JSON stringify Options
Edition: ES5
Concept: cycle
What you will learn:
Customize serialization and handle unsupported values and cycles. Focus: cycle.
*/

const x = {};
x.self = x;
try {
    JSON.stringify(x);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
