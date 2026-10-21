/*
Program: 09 - object conversion
Difficulty: Hard
Feature: Type Conversion
Edition: ES1+
Concept: object conversion
What you will learn:
Compare explicit conversion and implicit operator coercion. Focus: object conversion.
*/

const x = {
    valueOf() {
        return 7;
    }
};
console.log(x + 3);
/*
Expected Output:

10
*/
