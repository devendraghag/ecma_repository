/*
Program: 06 - arrow receiver
Difficulty: Medium
Feature: Function call
Edition: ES3
Concept: arrow receiver
What you will learn:
Invoke a normal function with an explicit receiver and individual arguments. Focus: arrow receiver.
*/

const obj = {
    value: 5,
    run() {
        const f = () => this.value;
        return f.call({ value: 99 });
    }
};
console.log(obj.run());
/*
Expected Output:

5
*/
