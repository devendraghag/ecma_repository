/*
Program: 09 - fixed redefinition
Difficulty: Hard
Feature: Property Descriptors
Edition: ES5
Concept: fixed redefinition
What you will learn:
Control writable, enumerable, configurable, and accessor attributes. Focus: fixed redefinition.
*/

const x = Object.defineProperty({}, "id", { value: 1 });
try {
    Object.defineProperty(x, "id", { value: 2 });
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
