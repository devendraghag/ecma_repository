/*
Program: 01 - replacer
Difficulty: Easy
Feature: JSON stringify Options
Edition: ES5
Concept: replacer
What you will learn:
Customize serialization and handle unsupported values and cycles. Focus: replacer.
*/

console.log(
    JSON.stringify({ id: 1, secret: "x" }, (k, v) =>
        k === "secret" ? undefined : v
    )
);
/*
Expected Output:

{"id":1}
*/
