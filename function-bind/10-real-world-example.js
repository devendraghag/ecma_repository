/*
Program: 10 - callback
Difficulty: Real-world / Interview
Feature: Function bind
Edition: ES5
Concept: callback
What you will learn:
Create a bound receiver and partially apply leading arguments. Focus: callback.
*/

const obj = {
    prefix: "ORD",
    format(id) {
        return this.prefix + "-" + id;
    }
};
console.log([1, 2].map(obj.format.bind(obj)).join(","));
/*
Expected Output:

ORD-1,ORD-2
*/
