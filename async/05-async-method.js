/*
Program: 05 — async object method
Difficulty: Medium
Feature: async
Concept: async object method
What you will learn:
How to use async for this specific use case.
*/

const service = {
    async load() {
        return "loaded";
    }
};
service.load().then(console.log);

/*
Expected Output:

loaded
*/
