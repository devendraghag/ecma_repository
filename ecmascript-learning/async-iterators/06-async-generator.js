/*
Program: 06 — async generator relationship
Difficulty: Medium
Feature: Async Iterators
Concept: async generator relationship
What you will learn:
How to use Async Iterators for this use case.
*/

async function* gen() {
    yield 1;
    yield 2;
}
(async () => {
    const it = gen();
    console.log((await it.next()).value);
})();

/*
Expected Output:

1
*/
