/*
Program: 06 — extract known config
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object Rest
Concept: extract known config
What you will learn:
How to use Object Rest for this use case.
*/

const cfg={host:"localhost",port:8080,secure:true}; const {host,...options}=cfg; console.log(host,options.port,options.secure);

/*
Expected Output:

localhost 8080 true
*/
