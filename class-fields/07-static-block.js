/*
Program: 07 - static block
Difficulty: Hard
Feature: Public and Private Class Fields
Edition: ES2022
Concept: static block
What you will learn:
Declare instance/static fields, private methods/accessors, initialization blocks, and brand checks. Focus: static block.
*/

class Settings {
    static mode;
    static {
        this.mode = "prod";
    }
}
console.log(Settings.mode);
/*
Expected Output:

prod
*/
