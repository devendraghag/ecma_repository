/*
Program: 08 — inspect all failures
Difficulty: Hard
Feature: Promise.any()
Concept: inspect all failures
What you will learn:
How to use Promise.any() for this use case.
*/

Promise.any([
    Promise.reject(new Error("x")),
    Promise.reject(new Error("y"))
]).catch((e) => console.log(e.errors.map((x) => x.message).join(",")));

/*
Expected Output:

x,y
*/
