/*
Program: 10 — configuration validation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: for...in
Concept: configuration validation
What you will learn:
How to use for...in for this specific use case.
*/

const config={host:"localhost",port:8080,secure:true};
for(const key in config) console.log(`${key}=${config[key]}`);

/*
Expected Output:

host=localhost
port=8080
secure=true
*/
