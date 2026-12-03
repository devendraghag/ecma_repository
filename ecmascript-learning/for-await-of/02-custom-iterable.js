/*
Program: 02 — consume custom async iterable
Difficulty: Easy
Feature: for await...of
Concept: consume custom async iterable
What you will learn:
How to use for await...of for this use case.
*/

const it = {
    [Symbol.asyncIterator]() {
        let i = 0;
        return {
            next: async () =>
                ++i <= 2 ? { value: i, done: false } : { done: true }
        };
    }
};
(async () => {
    for await (const v of it) console.log(v);
})();

/*
Expected Output:

1
2
*/
