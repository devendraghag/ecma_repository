/*
Program: 05 - accessor names
Difficulty: Medium
Feature: Function Metadata and Name Inference
Edition: ES2015+
Concept: accessor names
What you will learn:
Inspect function names, length, inferred accessor names, and constructor prototypes. Focus: accessor names.
*/

const x = {
    get value() {
        return 1;
    },
    set value(n) {}
};
const d = Object.getOwnPropertyDescriptor(x, "value");
console.log(d.get.name, d.set.name);
/*
Expected Output:

get value set value
*/
