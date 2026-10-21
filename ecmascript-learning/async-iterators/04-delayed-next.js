/*
Program: 04 — Promise-returning delayed next
Difficulty: Medium
Feature: Async Iterators
Concept: Promise-returning delayed next
What you will learn:
How to use Async Iterators for this use case.
*/

const iterable = {
    [Symbol.asyncIterator]() {
        let i = 0;
        return {
            next: () =>
                new Promise((r) =>
                    setTimeout(
                        () =>
                            r(
                                ++i <= 1
                                    ? { value: "A", done: false }
                                    : { done: true }
                            ),
                        1
                    )
                )
        };
    }
};
(async () => {
    console.log((await iterable[Symbol.asyncIterator]().next()).value);
})();

/*
Expected Output:

A
*/
