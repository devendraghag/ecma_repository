/*
Program: 10 — unique permission aggregation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Set
Concept: unique permission aggregation
What you will learn:
How to use Set for this specific use case.
*/

const roleA=["READ","WRITE"], roleB=["READ","DELETE"]; const permissions=[...new Set([...roleA,...roleB])]; console.log(permissions.join(","));

/*
Expected Output:

READ,WRITE,DELETE
*/
