/*
Program: 09 - apply
Difficulty: Hard
Feature: Reflect
Edition: ES2015
Concept: apply
What you will learn:
Use explicit reflection operations with predictable return values. Focus: apply.
*/

function add(a, b) {
    return this.base + a + b;
}
console.log(Reflect.apply(add, { base: 10 }, [2, 3]));
/*
Expected Output:

15
*/
