/*
Program: 09 - shared reference
Difficulty: Hard
Feature: Array fill
Edition: ES2015
Concept: shared reference
What you will learn:
Mutate ranges with a repeated value and understand reference reuse. Focus: shared reference.
*/

const a = new Array(2).fill({ value: 0 });
a[0].value = 9;
console.log(a[1].value);
/*
Expected Output:

9
*/
