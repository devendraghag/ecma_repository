/*
Program: 07 - array like join
Difficulty: Hard
Feature: Function call
Edition: ES3
Concept: array like join
What you will learn:
Invoke a normal function with an explicit receiver and individual arguments. Focus: array like join.
*/

console.log(Array.prototype.join.call({ 0: "A", 1: "B", length: 2 }, "-"));
/*
Expected Output:

A-B
*/
