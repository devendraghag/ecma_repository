/*
Program: 08 - define accessor
Difficulty: Hard
Feature: Getters and Setters
Edition: ES5
Concept: define accessor
What you will learn:
Expose computed properties and validate updates through accessor syntax. Focus: define accessor.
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
