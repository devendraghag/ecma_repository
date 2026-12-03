/*
Program: 10 - unscopables
Difficulty: Real-world / Interview
Feature: Well Known Symbol Hooks
Edition: ES2015+
Concept: unscopables
What you will learn:
with is legacy and forbidden in strict mode; this trusted-string example demonstrates why unscopables exists..
*/

const x = { hidden: 1, [Symbol.unscopables]: { hidden: true } };
const inspect = new Function("obj", "with (obj) { return typeof hidden; }");
console.log(inspect(x));
/*
Expected Output:

undefined
*/
