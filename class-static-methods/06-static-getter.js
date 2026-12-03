/*
Program: 06 - static getter
Difficulty: Medium
Feature: Static Methods
Edition: ES2015
Concept: static getter
What you will learn:
Attach factories and utilities to classes rather than instances. Focus: static getter.
*/

class Settings {
    static get mode() {
        return "prod";
    }
}
console.log(Settings.mode);
/*
Expected Output:

prod
*/
