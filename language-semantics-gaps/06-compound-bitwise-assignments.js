/*
Program: 06 - compound bitwise assignments
Difficulty: Medium
Feature: Language Semantics Edge Cases
Edition: ES1+
Concept: compound bitwise assignments
What you will learn:
Demonstrate selected lexical grammar, binding, wrapper, operator, and statement details that need focused coverage. Focus: compound bitwise assignments.
*/

let n = 3;
n |= 4;
n ^= 1;
n <<= 1;
n >>= 1;
n >>>= 1;
console.log(n);
/*
Expected Output:

3
*/
