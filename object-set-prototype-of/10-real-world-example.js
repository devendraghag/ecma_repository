/*
Program: 10 - prefer construction
Difficulty: Real-world / Interview
Feature: Object setPrototypeOf
Edition: ES2015
Concept: prefer construction
What you will learn:
Prefer establishing prototypes at construction over repeatedly changing them..
*/

const p = {
    describe() {
        return "ORDER:" + this.id;
    }
};
const x = Object.create(p);
x.id = 7;
console.log(x.describe());
/*
Expected Output:

ORDER:7
*/
