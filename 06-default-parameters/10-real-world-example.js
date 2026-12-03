/*
Program: 10 — configuration defaults
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Default Parameters
Concept: configuration defaults
What you will learn:
How to use Default Parameters for this specific use case.
*/

function buildConfig(env = "dev", retries = 3, timeout = retries * 1000) {
    return `${env}:${retries}:${timeout}`;
}
console.log(buildConfig("prod", 5));

/*
Expected Output:

prod:5:5000
*/
