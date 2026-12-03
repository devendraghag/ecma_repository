/*
Program: 04 - toJSON
Difficulty: Medium
Feature: JSON stringify Options
Edition: ES5
Concept: toJSON
What you will learn:
Customize serialization and handle unsupported values and cycles. Focus: toJSON.
*/

const x = {
    id: 1,
    secret: "x",
    toJSON() {
        return { id: this.id };
    }
};
console.log(JSON.stringify(x));
/*
Expected Output:

{"id":1}
*/
