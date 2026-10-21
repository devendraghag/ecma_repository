/*
Program: 03 — custom async iterable
Difficulty: Easy
Feature: Async Iterators
Concept: custom async iterable
What you will learn:
How to use Async Iterators for this use case.
*/

const iterable = {
    [Symbol.asyncIterator]() {
        let i = 0;
        return {
            next: async () =>
                ++i <= 2 ? { value: i, done: false } : { done: true }
        };
    }
};
(async () => {
    const it = iterable[Symbol.asyncIterator]();
    console.log((await it.next()).value);
})();

/*
Expected Output:

1
*/
