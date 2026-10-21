/*
Program: 10 - insertion order
Difficulty: Real-world / Interview
Feature: Map and Set Iteration APIs
Edition: ES2015
Concept: insertion order
What you will learn:
Inspect keys, values, entries, forEach arguments, clearing, and insertion order. Focus: insertion order.
*/

const m = new Map([
    ["A", 1],
    ["B", 2]
]);
m.delete("A");
m.set("A", 3);
console.log([...m.keys()].join(","));
/*
Expected Output:

B,A
*/
