/*
Program: 09 - empty statement and throw newline
Difficulty: Hard
Feature: Language Semantics Edge Cases
Edition: ES1+
Concept: empty statement and throw newline
What you will learn:
Demonstrate selected lexical grammar, binding, wrapper, operator, and statement details that need focused coverage. Focus: empty statement and throw newline.
*/

let count = 0;
for (let i = 0; i < 3; i++);
try {
    new Function('throw\nnew Error("bad")');
} catch (e) {
    console.log(count, e.name);
}
/*
Expected Output:

0 SyntaxError
*/
