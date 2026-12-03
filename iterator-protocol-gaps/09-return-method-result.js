/*
Program: 09 - return method result
Difficulty: Hard
Feature: Iterator Protocol and Cleanup Gaps
Edition: ES2015–ES2025
Concept: return method result
What you will learn:
Demonstrate iterator closing and errors, iterator helper cleanup, and the abstract Iterator base class when available. Focus: return method result.
*/

function* values() {
    yield 1;
}
const it = values();
it.next();
console.log(it.return(7).value, it.next().done);
/*
Expected Output:

7 true
*/
