/*
Program: 10 - independent records
Difficulty: Real-world / Interview
Feature: Array fill
Edition: ES2015
Concept: independent records
What you will learn:
Mutate ranges with a repeated value and understand reference reuse. Focus: independent records.
*/

const a = Array.from({ length: 2 }, () => ({ value: 0 }));
a[0].value = 9;
console.log(a[1].value);
/*
Expected Output:

0
*/
