/*
Program: 07 - accessor
Difficulty: Hard
Feature: Property Descriptors
Edition: ES5
Concept: accessor
What you will learn:
Control writable, enumerable, configurable, and accessor attributes. Focus: accessor.
*/

const x = Object.defineProperty({}, "value", {
    get() {
        return 42;
    }
});
console.log(x.value);
/*
Expected Output:

42
*/
