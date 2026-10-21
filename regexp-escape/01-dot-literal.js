/*
Program: 01 - dot literal
Difficulty: Easy
Feature: RegExp escape
Edition: ES2025
Concept: dot literal
What you will learn:
Escape dynamic literal text before embedding it into a regex source. Focus: dot literal.
*/

if (typeof RegExp.escape === "function") {
    const p = new RegExp(RegExp.escape("a.b"));
    console.log(p.test("a.b"), p.test("axb"));
} else {
    console.log("SKIP: RegExp escape is not supported by this runtime");
}
/*
Expected Output (when supported):

true false

Unsupported runtime output:
SKIP: RegExp escape is not supported by this runtime
*/
