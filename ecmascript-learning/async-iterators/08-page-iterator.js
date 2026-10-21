/*
Program: 08 — page-oriented async iterator
Difficulty: Hard
Feature: Async Iterators
Concept: page-oriented async iterator
What you will learn:
How to use Async Iterators for this use case.
*/

const pages = {
    data: [[1, 2], [3]],
    [Symbol.asyncIterator]() {
        let i = 0,
            d = this.data;
        return {
            next: async () =>
                i < d.length ? { value: d[i++], done: false } : { done: true }
        };
    }
};
(async () => {
    const it = pages[Symbol.asyncIterator]();
    console.log((await it.next()).value.join(","));
})();

/*
Expected Output:

1,2
*/
