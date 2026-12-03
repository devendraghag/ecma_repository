/*
Program: 10 - configuration fallback
Difficulty: Real-world / Interview
Feature: Optional Catch Binding
Edition: ES2019
Concept: configuration fallback
What you will learn:
Handle failures without declaring an unused exception parameter. Focus: configuration fallback.
*/

function config(text) {
    try {
        return JSON.parse(text);
    } catch {
        return { mode: "dev" };
    }
}
console.log(config("invalid").mode);
/*
Expected Output:

dev
*/
