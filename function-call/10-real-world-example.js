/*
Program: 10 - formatter
Difficulty: Real-world / Interview
Feature: Function call
Edition: ES3
Concept: formatter
What you will learn:
Invoke a normal function with an explicit receiver and individual arguments. Focus: formatter.
*/

function describe(prefix) {
    return prefix + ":" + this.id;
}
console.log(describe.call({ id: 42 }, "ORDER"));
/*
Expected Output:

ORDER:42
*/
