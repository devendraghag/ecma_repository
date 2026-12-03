/*
Program: 10 - token scan
Difficulty: Real-world / Interview
Feature: RegExp Unicode and Sticky Flags
Edition: ES2015
Concept: token scan
What you will learn:
Use Unicode-aware matching, sticky positions, and flags inspection. Focus: token scan.
*/

const p = /\d+/y;
p.lastIndex = 2;
console.log(p.exec("id42")[0]);
/*
Expected Output:

42
*/
