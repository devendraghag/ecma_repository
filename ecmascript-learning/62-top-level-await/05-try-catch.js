/*
Program: 05 — handle top-level rejection
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Top-Level await
Concept: handle top-level rejection
What you will learn:
How to use Top-Level await for this use case.
*/

try {
    await Promise.reject(new Error("load failed"));
} catch (error) {
    console.log(error.message);
}

/*
Expected Output:

load failed
*/
