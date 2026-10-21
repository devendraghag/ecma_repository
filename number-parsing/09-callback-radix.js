/*
Program: 09 - callback radix
Difficulty: Hard
Feature: Number Parsing
Edition: ES1+
Concept: callback radix
What you will learn:
Do not pass parseInt directly to map: its second argument would receive the index..
*/

console.log(["10", "10", "10"].map((x) => parseInt(x, 10)).join(","));
/*
Expected Output:

10,10,10
*/
