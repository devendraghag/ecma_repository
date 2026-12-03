/*
Program: 09 — custom iterable
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: for...of
Concept: custom iterable
What you will learn:
How to use for...of for this specific use case.
*/

const range={*[Symbol.iterator](){yield 1;yield 2;yield 3;}};
for(const n of range) console.log(n);

/*
Expected Output:

1
2
3
*/
