/*
Program: 10 - shared metadata
Difficulty: Real-world / Interview
Feature: Symbol Registry
Edition: ES2015
Concept: shared metadata
What you will learn:
Compare unique symbols with shared symbols from the global registry. Focus: shared metadata.
*/

const key = Symbol.for("course.meta");
const x = { [key]: { active: true } };
console.log(x[Symbol.for("course.meta")].active);
/*
Expected Output:

true
*/
