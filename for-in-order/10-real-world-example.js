/*
Program: 10 - own-only output
Difficulty: Real-world / Interview
Feature: for in Enumeration Order
Edition: ES2020
Concept: own-only output
What you will learn:
Demonstrate own integer-key ordering, insertion order, prototype traversal, and symbol exclusion. Focus: own-only output.
*/

const x = Object.create({ internal: 1 });
x.host = "localhost";
x.port = 8080;
const out = [];
for (const k in x) if (Object.hasOwn(x, k)) out.push(k + "=" + x[k]);
console.log(out.join(";"));
/*
Expected Output:

host=localhost;port=8080
*/
