/*
Program: 05 - validation
Difficulty: Medium
Feature: Getters and Setters
Edition: ES5
Concept: validation
What you will learn:
Expose computed properties and validate updates through accessor syntax. Focus: validation.
*/

const x = {
    set age(n) {
        if (n < 0) throw new RangeError("negative");
    }
};
try {
    x.age = -1;
} catch (e) {
    console.log(e.message);
}
/*
Expected Output:

negative
*/
