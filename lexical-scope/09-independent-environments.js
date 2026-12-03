/*
Program: 09 - Independent lexical environments
Difficulty: Hard
Feature: Lexical Scope
Concept: Independent lexical environments
What you will learn:
Each call to an outer function creates separate bindings for the closures returned by that call.
*/

function createCounter(start) {
    let count = start;
    return () => ++count;
}
const first = createCounter(0);
const second = createCounter(10);
console.log(first());
console.log(first());
console.log(second());
console.log(first());

/*
Expected Output:

1
2
11
3
*/
