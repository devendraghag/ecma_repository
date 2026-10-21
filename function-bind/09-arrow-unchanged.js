/*
Program: 09 - arrow unchanged
Difficulty: Hard
Feature: Function bind
Edition: ES5
Concept: arrow unchanged
What you will learn:
Create a bound receiver and partially apply leading arguments. Focus: arrow unchanged.
*/

const obj = {
    value: 7,
    make() {
        return () => this.value;
    }
};
console.log(obj.make().bind({ value: 99 })());
/*
Expected Output:

7
*/
