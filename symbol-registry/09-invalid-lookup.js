/*
Program: 09 - invalid lookup
Difficulty: Hard
Feature: Symbol Registry
Edition: ES2015
Concept: invalid lookup
What you will learn:
Compare unique symbols with shared symbols from the global registry. Focus: invalid lookup.
*/

try {
    Symbol.keyFor("id");
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
