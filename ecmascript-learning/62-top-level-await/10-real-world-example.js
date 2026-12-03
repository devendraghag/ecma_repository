/*
Program: 10 — application bootstrap
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Top-Level await
Concept: application bootstrap
What you will learn:
How to use Top-Level await for this use case.
*/

const loadConfig = async () => ({ env: "prod" });
const connect = async config => `connected:${config.env}`;
const config = await loadConfig();
const state = await connect(config);
console.log(state);

/*
Expected Output:

connected:prod
*/
