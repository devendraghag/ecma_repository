/*
Program: 01 — arrow captures surrounding this
Difficulty: Easy
Feature: Lexical this
Concept: arrow captures surrounding this
What you will learn:
How to use Lexical this for this use case.
*/

const obj = {
    value: 7,
    read() {
        const f = () => this.value;
        return f();
    }
};
console.log(obj.read());

/*
Expected Output:

7
*/
