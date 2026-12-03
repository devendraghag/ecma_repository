# 75 — Weak References

## 1. What is this feature?

Understand strong vs weak reachability and GC-safe weak-reference patterns.

> **GC note:** Garbage collection timing is nondeterministic. None of the examples depend on a target being collected at a particular time.

## 2. Basic Syntax

```js
const ref = new WeakRef(object);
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
**Incorrect:** treating `Weak References` as identical to `strong references vs weak references`.  
**Correct:** compare settlement, mutation, return type, scope, or evaluation semantics first.

### Mistake 2 — Ignoring edge cases
Check empty inputs, rejection paths, no-match results, invalid indexes, falsy values, and missing values.

### Mistake 3 — Overusing concise syntax
Prefer explicit code when a short expression becomes difficult to read or debug.

## 9. Important Edge Cases

The runnable examples cover important empty-input, failure, identity, mutation, indexing, truthiness, closure, callback, or asynchronous-sequence cases where relevant.

## 10. Related Feature Comparison

**strong references vs weak references**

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
| 01 | `01-strong-reference.js` | Easy | strong reference keeps object reachable |
| 02 | `02-weakmap-metadata.js` | Easy | WeakMap metadata |
| 03 | `03-weakset-marker.js` | Easy | WeakSet marker |
| 04 | `04-weakref-create.js` | Medium | create WeakRef |
| 05 | `05-deref-while-strong.js` | Medium | deref while strong reference exists |
| 06 | `06-no-gc-assumption.js` | Medium | code does not assume collection |
| 07 | `07-cache-shape.js` | Medium-Hard | weak cache shape |
| 08 | `08-weakmap-vs-map.js` | Hard | WeakMap uses object keys |
| 09 | `09-supporting-finalization-concept.js` | Hard | FinalizationRegistry existence |
| 10 | `10-real-world-example.js` | Real-world / Interview | conceptual image cache |

## 12. Interview Questions

### Question 1
What is `Weak References`?

**Answer:** Understand strong vs weak reachability and GC-safe weak-reference patterns.

### Question 2
What is the basic syntax?

**Answer:** `const ref = new WeakRef(object);`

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
How does it compare with `strong references vs weak references`?

**Answer:** They overlap conceptually but differ in settlement rules, mutation, evaluation, scope, or return shape.

### Question 10
How would you explain it in an interview?

**Answer:** Define it, show minimal syntax, state one key rule, give one practical use case, and mention one common pitfall.

## 13. Java Developer Note

Use Java analogies only as orientation. JavaScript Promises are not identical to `CompletableFuture`; closures differ from Java lambda capture rules; and JavaScript's dynamic `this`, truthiness, and runtime typing require separate understanding.

## 14. Quick Revision

| Topic | Revision |
|---|---|
| Feature | Weak References |
| Purpose | Understand strong vs weak reachability and GC-safe weak-reference patterns. |
| Syntax | `const ref = new WeakRef(object);` |
| Comparison | strong references vs weak references |
| Programs | 10 runnable examples |
| Practice | 15 unsolved problems |
| Interview | 10 Q&A |
