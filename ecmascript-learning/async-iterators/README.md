# 84 — Async Iterators

## 1. What is this feature?

Produce asynchronous sequences through Symbol.asyncIterator and Promise-returning next().

## 2. Basic Syntax

```js
obj[Symbol.asyncIterator] = () => ({ next: async () => ({ value, done }) });
```

## 3. Why do we need it?

It provides clearer modern ECMAScript syntax or behavior for a recurring programming problem.

## 4. How does it work?

Focus on the feature's inputs, return value, mutation behavior, evaluation order, and error behavior. Each example isolates one important behavior.

## 5. When should we use it?

Use it when its semantics match the requirement and make the code easier to understand.

## 6. When should we avoid it?

Avoid it when the construct obscures intent, when an older/wider-compatible API is required, or when a different control-flow/data pattern is a better fit.

## 7. Important Rules

- Promises do not create threads by themselves.
- `Promise.race()` settles on the first settlement, not the first success.
- `Promise.any()` fulfills on the first success and uses `AggregateError` if all fail.
- `Promise.allSettled()` waits for every input.
- Copying array methods such as `toSorted()`, `toReversed()`, `toSpliced()`, and `with()` do not mutate the original array.
- Weak-reference code must never depend on garbage-collection timing.
- Arrow functions do not create their own `this`.
- `&&` and `||` return operands, not always Boolean values.
- Nested ternaries should remain readable.

## 8. Common Mistakes

### Mistake 1 — Confusing a similar feature
**Incorrect:** treating `Async Iterators` as identical to `async iterators vs synchronous iterators`.  
**Correct:** compare settlement, mutation, return type, scope, or evaluation semantics first.

### Mistake 2 — Ignoring edge cases
Check empty inputs, rejection paths, no-match results, invalid indexes, falsy values, and missing values.

### Mistake 3 — Overusing concise syntax
Prefer explicit code when a short expression becomes difficult to read or debug.

## 9. Important Edge Cases

The runnable examples cover important empty-input, failure, identity, mutation, indexing, truthiness, closure, callback, or asynchronous-sequence cases where relevant.

## 10. Related Feature Comparison

**async iterators vs synchronous iterators**

Compare:
- purpose
- input
- returned value
- mutation behavior
- success/failure behavior
- execution order
- common production use case

## 11. Program Index

| # | Program | Difficulty | Main Concept |
|---|---|---|---|
| 01 | `01-basic.js` | Easy | manual async iterator next |
| 02 | `02-done.js` | Easy | async iterator done result |
| 03 | `03-symbol-async-iterator.js` | Easy | custom async iterable |
| 04 | `04-delayed-next.js` | Medium | Promise-returning delayed next |
| 05 | `05-consume-manually.js` | Medium | manual async consumption |
| 06 | `06-async-generator.js` | Medium | async generator relationship |
| 07 | `07-error.js` | Medium-Hard | async iterator error |
| 08 | `08-page-iterator.js` | Hard | page-oriented async iterator |
| 09 | `09-stream-like.js` | Hard | stream-like delayed sequence |
| 10 | `10-real-world-example.js` | Real-world / Interview | custom paginated async iterator |

## 12. Interview Questions

### Question 1
What is `Async Iterators`?

**Answer:** Produce asynchronous sequences through Symbol.asyncIterator and Promise-returning next().

### Question 2
What is the basic syntax?

**Answer:** `obj[Symbol.asyncIterator] = () => ({ next: async () => ({ value, done }) });`

### Question 3
What problem does it solve?

**Answer:** It gives JavaScript a direct modern pattern for this behavior instead of requiring more manual code.

### Question 4
What does it return?

**Answer:** The feature-specific return value is demonstrated by the examples; pay special attention to Promises, indexes, copied arrays, and function results.

### Question 5
Does it mutate existing data?

**Answer:** It depends on the feature. The copying array methods in this batch return new arrays; many function/operator features do not mutate unless your own callback/body does so.

### Question 6
What is a common mistake?

**Answer:** Confusing it with a related feature or overlooking rejection, short-circuiting, binding, or no-match behavior.

### Question 7
What edge case matters?

**Answer:** Empty iterables, rejected Promises, invalid indexes, garbage-collection nondeterminism, and falsy/nullish values are common interview edge cases.

### Question 8
When would you use it in real code?

**Answer:** When its exact semantics make the code clearer and safer than a manual alternative.

### Question 9
How does it compare with `async iterators vs synchronous iterators`?

**Answer:** They overlap conceptually but differ in settlement rules, mutation, evaluation, scope, or return shape.

### Question 10
How would you explain it in an interview?

**Answer:** Define it, show minimal syntax, state one key rule, give one practical use case, and mention one common pitfall.

## 13. Java Developer Note

Use Java analogies only as orientation. JavaScript Promises are not identical to `CompletableFuture`; closures differ from Java lambda capture rules; and JavaScript's dynamic `this`, truthiness, and runtime typing require separate understanding.

## 14. Quick Revision

| Topic | Revision |
|---|---|
| Feature | Async Iterators |
| Purpose | Produce asynchronous sequences through Symbol.asyncIterator and Promise-returning next(). |
| Syntax | `obj[Symbol.asyncIterator] = () => ({ next: async () => ({ value, done }) });` |
| Comparison | async iterators vs synchronous iterators |
| Programs | 10 runnable examples |
| Practice | 15 unsolved problems |
| Interview | 10 Q&A |
