/*
Program: 06 — rethrow with cause
Difficulty: Medium
Feature: Error cause
Concept: rethrow with cause
What you will learn:
How to use Error cause for this use case.
*/

function low() {
    throw new Error("low");
}
try {
    low();
} catch (e) {
    const high = new Error("high", { cause: e });
    console.log(high.message, high.cause.message);
}

/*
Expected Output:

high low
*/
