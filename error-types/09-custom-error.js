/*
Program: 09 - custom error
Difficulty: Hard
Feature: Built-in Error Types
Edition: ES3+
Concept: custom error
What you will learn:
Distinguish syntax, type, reference, range, URI, eval, and aggregate failures. Focus: custom error.
*/

class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}
console.log(new ValidationError("invalid").toString());
/*
Expected Output:

ValidationError: invalid
*/
