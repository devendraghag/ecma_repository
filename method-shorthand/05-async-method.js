/*
Program: 05 — async concise method
Difficulty: Medium
Feature: Method Shorthand
Concept: async concise method
What you will learn:
How to use Method Shorthand for this use case.
*/

const service = {
    async load() {
        return 5;
    }
};
service.load().then(console.log);

/*
Expected Output:

5
*/
