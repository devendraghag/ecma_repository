# 02 — const

## 1. What is this feature?

Block-scoped bindings that cannot be reassigned.

This module moves from basic syntax to practical and interview-level examples.

## 2. Basic Syntax

```js
const value = 10;
```

## 3. Why was it introduced / why do we use it?

It makes common JavaScript tasks clearer, safer, or more expressive than older/manual patterns. The examples in this module show where the feature improves readability and intent.

## 4. How does it work?

Read the syntax from left to right and pay attention to whether the feature creates a value, transforms a value, changes scope, or controls asynchronous behavior. Each runnable file isolates one behavior so you can observe it directly.

## 5. When should we use it?

Use it when the feature expresses the intent more clearly than a manual alternative, especially when it reduces boilerplate without hiding important behavior.

## 6. When should we avoid it?

Avoid using syntax only for cleverness. Prefer a simpler construct when the modern feature would make code harder for the team to understand. Also respect feature-specific limitations shown in the examples.

## 7. Important Rules

- Keep scope and mutation behavior explicit.
- Understand the return value before chaining the feature with other operations.
- Do not assume shallow copying is deep copying.
- For asynchronous features, remember that Promises do not mean a new thread is created.
- For WeakMap/WeakSet, garbage collection timing is nondeterministic and cannot be used for program correctness.
- Check runtime compatibility for newer ECMAScript APIs.

## 8. Common Mistakes

### Mistake 1 — Using the feature without understanding its return value

**Incorrect:** chaining operations while assuming the wrong returned type.

**Correct:** verify whether the feature returns a value, index, array, object, iterator, or Promise.

### Mistake 2 — Confusing related syntax

**Incorrect:** treating related features as interchangeable.

**Correct:** compare their semantics before choosing one.

### Mistake 3 — Overcomplicating simple code

**Incorrect:** using advanced syntax where a direct statement is clearer.

**Correct:** optimize first for correctness and readability.

## 9. Related Feature Comparison

**const vs let vs var**

Study both sides based on:
- input accepted
- output returned
- mutation behavior
- scope/iteration direction when relevant
- error/failure behavior when relevant
- best practical use case

## 10. Program Index

| # | File | Difficulty | Main Concept |
|---|---|---|---|
| 01 | `01-basic-constant.js` | Easy | basic const declaration |
| 02 | `02-block-scope.js` | Easy | block scope |
| 03 | `03-object-mutation.js` | Easy | object mutation |
| 04 | `04-array-mutation.js` | Medium | array mutation |
| 05 | `05-reference-stability.js` | Medium | binding vs referenced value |
| 06 | `06-loop-const.js` | Medium | const per iteration |
| 07 | `07-destructuring-const.js` | Medium-Hard | destructuring into constants |
| 08 | `08-function-constants.js` | Hard | local constants |
| 09 | `09-nested-const.js` | Hard | nested constant shadowing |
| 10 | `10-real-world-example.js` | Real-world / Interview | const with let in business logic |

## 11. Interview Questions

### Question 1
What is `const`?

**Answer:** Block-scoped bindings that cannot be reassigned.

### Question 2
What problem does it solve?

**Answer:** It provides a clearer modern ECMAScript pattern for its intended operation and reduces manual boilerplate.

### Question 3
What is the basic syntax?

**Answer:** See the syntax section above and Program 01.

### Question 4
Does it mutate existing data?

**Answer:** It depends on the feature. Check the feature's semantics; examples explicitly show mutation where it matters.

### Question 5
What does it return?

**Answer:** The return value depends on the feature. The programs demonstrate the exact return shape and common no-match/failure behavior.

### Question 6
What is a common mistake?

**Answer:** Confusing it with a similar feature or assuming behavior such as deep copying, Boolean-only results, or automatic concurrency.

### Question 7
How would you use it in production code?

**Answer:** Use it where it makes intent clearer, keep edge cases explicit, and combine it with validation/error handling as needed.

### Question 8
What edge case should you remember?

**Answer:** Pay attention to missing values, empty collections, scope boundaries, object identity, or Promise rejection depending on the feature.

### Question 9
How does it compare with `const vs let vs var`?

**Answer:** They overlap in some use cases but differ in semantics; choose based on return value, mutation, key/value behavior, iteration behavior, or failure handling.

### Question 10
How would you explain it in an interview?

**Answer:** Define it, show the smallest syntax example, state its key rule, then give one practical use case and one common pitfall.

## 12. Java Developer Note

Java Developer Note: JavaScript `const` prevents rebinding. It does not make an object deeply immutable, so it is not the same as an immutable Java object.

## 13. Quick Revision

| Topic | Revision |
|---|---|
| Feature | const |
| Purpose | Block-scoped bindings that cannot be reassigned. |
| Syntax | `const value = 10;` |
| Comparison | const vs let vs var |
| Programs | 10 runnable examples |
| Practice | 15 unsolved problems |
| Interview | 10 Q&A |
