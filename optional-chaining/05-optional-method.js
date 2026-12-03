/*
Program: 05 — optional method call
Difficulty: Medium
Feature: Optional Chaining ?. 
Concept: optional method call
What you will learn:
How to use Optional Chaining ?.  for this use case.
*/

const obj = {
    run() {
        return "done";
    }
};
console.log(obj.run?.());

/*
Expected Output:

done
*/
