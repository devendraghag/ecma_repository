/*
Program: 05 — form-style mapping
Difficulty: Medium
Feature: Computed Property Names
Concept: form-style mapping
What you will learn:
How to use Computed Property Names for this use case.
*/

const name = "email";
const form = { [name]: "a@b.com" };
console.log(form.email);

/*
Expected Output:

a@b.com
*/
