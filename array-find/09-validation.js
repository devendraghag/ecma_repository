/*
Program: 09 — lookup allowed record
Difficulty: Hard
Feature: Array.find()
Concept: lookup allowed record
What you will learn:
How to use Array.find() for this specific use case.
*/

const roles = [{ code: "USER" }, { code: "ADMIN" }];
console.log(Boolean(roles.find((r) => r.code === "ADMIN")));

/*
Expected Output:

true
*/
