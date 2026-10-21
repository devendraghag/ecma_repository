/*
Program: 10 - preserve accessor
Difficulty: Real-world / Interview
Feature: Property Descriptors
Edition: ES5
Concept: preserve accessor
What you will learn:
Control writable, enumerable, configurable, and accessor attributes. Focus: preserve accessor.
*/

const source = {
    get total() {
        return 42;
    }
};
const x = Object.defineProperties({}, Object.getOwnPropertyDescriptors(source));
console.log(x.total, typeof Object.getOwnPropertyDescriptor(x, "total").get);
/*
Expected Output:

42 function
*/
