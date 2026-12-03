/*
Program: 07 - static setter
Difficulty: Hard
Feature: Static Methods
Edition: ES2015
Concept: static setter
What you will learn:
Attach factories and utilities to classes rather than instances. Focus: static setter.
*/

class Settings {
    static set mode(v) {
        this.current = v;
    }
}
Settings.mode = "test";
console.log(Settings.current);
/*
Expected Output:

test
*/
