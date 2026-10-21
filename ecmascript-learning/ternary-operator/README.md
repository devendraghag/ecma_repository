# 78 — Ternary Operator

## 1. What is this feature?

Choose between two expression results with condition ? a : b.

## 2. Basic Syntax

```js
condition ? whenTrue : whenFalse;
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
**Incorrect:** treating `Ternary Operator` as identical to `ternary vs if/else`.  
**Correct:** compare settlement, mutation, return type, scope, or evaluation semantics first.

### Mistake 2 — Ignoring edge cases
Check empty inputs, rejection paths, no-match results, invalid indexes, falsy values, and missing values.

### Mistake 3 — Overusing concise syntax
Prefer explicit code when a short expression becomes difficult to read or debug.

## 9. Important Edge Cases

The runnable examples cover important empty-input, failure, identity, mutation, indexing, truthiness, closure, callback, or asynchronous-sequence cases where relevant.

## 10. Related Feature Comparison

**ternary vs if/else**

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
| 01 | `01-basic.js` | Easy | basic ternary |
| 02 | `02-assignment.js` | Easy | assign ternary result |
| 03 | `03-function-return.js` | Easy | return ternary result |
| 04 | `04-object-property.js` | Medium | ternary in object property |
| 05 | `05-template.js` | Medium | ternary inside template |
| 06 | `06-nested-readable.js` | Medium | limited nested ternary |
| 07 | `07-boolean-value.js` | Medium-Hard | choose Boolean-like output |
| 08 | `08-array-map.js` | Hard | ternary in transformation |
| 09 | `09-compare-if.js` | Hard | same result as if/else |
| 10 | `10-real-world-example.js` | Real-world / Interview | business status calculation |

## 12. Interview Questions

### Question 1
What is `Ternary Operator`?

**Answer:** Choose between two expression results with condition ? a : b.

### Question 2
What is the basic syntax?

**Answer:** `condition ? whenTrue : whenFalse;`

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
How does it compare with `ternary vs if/else`?

**Answer:** They overlap conceptually but differ in settlement rules, mutation, evaluation, scope, or return shape.

### Question 10
How would you explain it in an interview?

**Answer:** Define it, show minimal syntax, state one key rule, give one practical use case, and mention one common pitfall.

## 13. Java Developer Note

Use Java analogies only as orientation. JavaScript Promises are not identical to `CompletableFuture`; closures differ from Java lambda capture rules; and JavaScript's dynamic `this`, truthiness, and runtime typing require separate understanding.

## 14. Quick Revision

| Topic | Revision |
|---|---|
| Feature | Ternary Operator |
| Purpose | Choose between two expression results with condition ? a : b. |
| Syntax | `condition ? whenTrue : whenFalse;` |
| Comparison | ternary vs if/else |
| Programs | 10 runnable examples |
| Practice | 15 unsolved problems |
| Interview | 10 Q&A |
