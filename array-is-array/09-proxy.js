/*
Program: 09 - proxy
Difficulty: Hard
Feature: Array isArray
Edition: ES5
Concept: proxy
What you will learn:
Distinguish actual arrays from array-like objects and typed arrays. Focus: proxy.
*/

console.log(Array.isArray(new Proxy([], {})));
/*
Expected Output:

true
*/
