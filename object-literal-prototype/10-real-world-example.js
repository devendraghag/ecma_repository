/*
Program: 10 - shared behavior
Difficulty: Real-world / Interview
Feature: Object Literal Prototype
Edition: ES2015
Concept: shared behavior
What you will learn:
Use the special __proto__ initializer and distinguish computed data properties. Focus: shared behavior.
*/

const p = {
    summary() {
        return this.id + ":" + this.total;
    }
};
const x = { __proto__: p, id: 1, total: 250 };
console.log(x.summary());
/*
Expected Output:

1:250
*/
