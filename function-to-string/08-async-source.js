/*
Program: 08 - async source
Difficulty: Hard
Feature: Function toString
Edition: ES2019
Concept: async source
What you will learn:
Inspect function source while distinguishing native or bound placeholders. Focus: async source.
*/

async function load() {}
console.log(load.toString().startsWith("async"));
/*
Expected Output:

true
*/
