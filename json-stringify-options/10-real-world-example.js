/*
Program: 10 - ignored keys
Difficulty: Real-world / Interview
Feature: JSON stringify Options
Edition: ES5
Concept: ignored keys
What you will learn:
Customize serialization and handle unsupported values and cycles. Focus: ignored keys.
*/

const key = Symbol("id");
const x = Object.defineProperty({ id: 1, [key]: 2 }, "hidden", { value: 3 });
console.log(JSON.stringify(x));
/*
Expected Output:

{"id":1}
*/
