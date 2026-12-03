/*
Program: 09 - bigint
Difficulty: Hard
Feature: JSON stringify Options
Edition: ES5
Concept: bigint
What you will learn:
Customize serialization and handle unsupported values and cycles. Focus: bigint.
*/

console.log(
    JSON.stringify({ id: 9007199254740993n }, (k, v) =>
        typeof v === "bigint" ? v.toString() : v
    )
);
/*
Expected Output:

{"id":"9007199254740993"}
*/
