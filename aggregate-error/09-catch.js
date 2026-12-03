/*
Program: 09 - catch
Difficulty: Hard
Feature: AggregateError
Edition: ES2021
Concept: catch
What you will learn:
Construct and inspect multiple failures independently of Promise.any. Focus: catch.
*/

try {
    throw new AggregateError([new Error("bad")], "batch");
} catch (e) {
    console.log(e instanceof AggregateError, e.errors[0].message);
}
/*
Expected Output:

true bad
*/
