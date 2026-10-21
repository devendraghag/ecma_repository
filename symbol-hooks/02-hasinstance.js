/*
Program: 02 - hasInstance
Difficulty: Easy
Feature: Well Known Symbol Hooks
Edition: ES2015+
Concept: hasInstance
What you will learn:
Customize conversion, matching, iteration-related behavior, and object tags. Focus: hasInstance.
*/

class Even {
    static [Symbol.hasInstance](n) {
        return typeof n === "number" && n % 2 === 0;
    }
}
console.log(4 instanceof Even);
/*
Expected Output:

true
*/
