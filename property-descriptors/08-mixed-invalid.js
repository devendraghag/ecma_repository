/*
Program: 08 - mixed invalid
Difficulty: Hard
Feature: Property Descriptors
Edition: ES5
Concept: mixed invalid
What you will learn:
Control writable, enumerable, configurable, and accessor attributes. Focus: mixed invalid.
*/

try {
    Object.defineProperty({}, "x", {
        value: 1,
        get() {
            return 2;
        }
    });
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
