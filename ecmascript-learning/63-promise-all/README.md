# 63 — Promise.all()

## 1. What is this feature?

Wait for multiple inputs and fulfill with ordered results, rejecting when one input rejects.

## 2. Basic Syntax

```js
const values = await Promise.all(promises);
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
**Incorrect:** treating `Promise.all()` as identical to `Promise.all vs allSettled vs race vs any`.  
**Correct:** compare settlement, mutation, return type, scope, or evaluation semantics first.

### Mistake 2 — Ignoring edge cases
Check empty inputs, rejection paths, no-match results, invalid indexes, falsy values, and missing values.

### Mistake 3 — Overusing concise syntax
Prefer explicit code when a short expression becomes difficult to read or debug.

## 9. Important Edge Cases

The runnable examples cover important empty-input, failure, identity, mutation, indexing, truthiness, closure, callback, or asynchronous-sequence cases where relevant.

## 10. Related Feature Comparison

**Promise.all vs allSettled vs race vs any**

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
| 01 | `01-basic.js` | Easy | combine fulfilled Promises |
| 02 | `02-order-preserved.js` | Easy | results keep input order |
| 03 | `03-values-and-promises.js` | Easy | mix plain values and Promises |
| 04 | `04-empty.js` | Medium | empty iterable |
| 05 | `05-rejection.js` | Medium | reject when one rejects |
| 06 | `06-destructure.js` | Medium | destructure results |
| 07 | `07-independent-jobs.js` | Medium-Hard | run independent async jobs together |
| 08 | `08-map-to-promises.js` | Hard | map inputs to Promises |
| 09 | `09-aggregate-total.js` | Hard | aggregate async results |
| 10 | `10-real-world-example.js` | Real-world / Interview | load independent app resources |

## 12. Interview Questions

### Question 1
What is `Promise.all()`?

**Answer:** Wait for multiple inputs and fulfill with ordered results, rejecting when one input rejects.

### Question 2
What is the basic syntax?

**Answer:** `const values = await Promise.all(promises);`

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
How does it compare with `Promise.all vs allSettled vs race vs any`?

**Answer:** They overlap conceptually but differ in settlement rules, mutation, evaluation, scope, or return shape.

### Question 10
How would you explain it in an interview?

**Answer:** Define it, show minimal syntax, state one key rule, give one practical use case, and mention one common pitfall.

## 13. Java Developer Note

Use Java analogies only as orientation. JavaScript Promises are not identical to `CompletableFuture`; closures differ from Java lambda capture rules; and JavaScript's dynamic `this`, truthiness, and runtime typing require separate understanding.

## 14. Quick Revision

| Topic | Revision |
|---|---|
| Feature | Promise.all() |
| Purpose | Wait for multiple inputs and fulfill with ordered results, rejecting when one input rejects. |
| Syntax | `const values = await Promise.all(promises);` |
| Comparison | Promise.all vs allSettled vs race vs any |
| Programs | 10 runnable examples |
| Practice | 15 unsolved problems |
| Interview | 10 Q&A |
