/*
Program: 07 — async iterator error
Difficulty: Medium-Hard
Feature: Async Iterators
Concept: async iterator error
What you will learn:
How to use Async Iterators for this use case.
*/

const it = {
    async next() {
        throw new Error("boom");
    }
};
it.next().catch((e) => console.log(e.message));

/*
Expected Output:

boom
*/
