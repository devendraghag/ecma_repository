/*
Program: 10 — custom paginated async iterator
Difficulty: Real-world / Interview
Feature: Async Iterators
Concept: custom paginated async iterator
What you will learn:
How to use Async Iterators for this use case.
*/

const paged = {
    pages: [
        [1, 2],
        [3, 4]
    ],
    [Symbol.asyncIterator]() {
        let i = 0,
            p = this.pages;
        return {
            next: async () =>
                i < p.length ? { value: p[i++], done: false } : { done: true }
        };
    }
};
(async () => {
    const it = paged[Symbol.asyncIterator]();
    const a = await it.next();
    const b = await it.next();
    console.log(a.value.concat(b.value).join(","));
})();

/*
Expected Output:

1,2,3,4
*/
