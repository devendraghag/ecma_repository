/*
Program: 07 - helper callback throw
Difficulty: Hard
Feature: Iterator Protocol and Cleanup Gaps
Edition: ES2015–ES2025
Concept: helper callback throw
What you will learn:
Demonstrate iterator closing and errors, iterator helper cleanup, and the abstract Iterator base class when available. Focus: helper callback throw.
*/

if (typeof Iterator === "function") {
    try {
        Iterator.from([1, 2])
            .map(() => {
                throw new Error("bad");
            })
            .next();
    } catch (e) {
        console.log(e.message);
    }
} else console.log("SKIP: Iterator helpers unsupported");
/*
Expected Output:

bad
*/
