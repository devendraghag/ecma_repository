/*
Program: 08 - computed static
Difficulty: Hard
Feature: Static Methods
Edition: ES2015
Concept: computed static
What you will learn:
Attach factories and utilities to classes rather than instances. Focus: computed static.
*/

const key = "run";
class Tool {
    static [key]() {
        return "done";
    }
}
console.log(Tool.run());
/*
Expected Output:

done
*/
