/*
Program: 08 - callback index
Difficulty: Hard
Feature: Map groupBy
Edition: ES2024
Concept: callback index
What you will learn:
Group iterable values using keys of any type, preserving key identity. Focus: callback index.
*/

if (typeof Map.groupBy === "function") {
    const m = Map.groupBy(["a", "b", "c"], (v, i) => i % 2);
    console.log(m.get(0).join(","));
} else {
    console.log("SKIP: Map groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

a,c

Unsupported runtime output:
SKIP: Map groupBy is not supported by this runtime
*/
