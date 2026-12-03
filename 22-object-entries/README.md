# 22 — Object.entries()

## 1. What is this feature?

Convert an object's own enumerable string-keyed properties into key/value pairs.

This module moves from basic syntax to practical and interview-level examples.

## 2. Basic Syntax

```js
const entries = Object.entries(object);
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

**Object.entries vs Object.keys vs Object.values**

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
| 01 | `01-basic.js` | Easy | key/value pairs |
| 02 | `02-iterate.js` | Easy | iterate entries |
| 03 | `03-filter.js` | Easy | filter entries |
| 04 | `04-transform.js` | Medium | transform entries |
| 05 | `05-to-map.js` | Medium | object to Map |
| 06 | `06-from-entries-roundtrip.js` | Medium | round trip |
| 07 | `07-sum-values.js` | Medium-Hard | aggregate entries |
| 08 | `08-rename-keys.js` | Hard | transform keys |
| 09 | `09-config-output.js` | Hard | format configuration |
| 10 | `10-real-world-example.js` | Real-world / Interview | filter sensitive field |

## 11. Interview Questions

### Question 1
What is `Object.entries()`?

**Answer:** Convert an object's own enumerable string-keyed properties into key/value pairs.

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
How does it compare with `Object.entries vs Object.keys vs Object.values`?

**Answer:** They overlap in some use cases but differ in semantics; choose based on return value, mutation, key/value behavior, iteration behavior, or failure handling.

### Question 10
How would you explain it in an interview?

**Answer:** Define it, show the smallest syntax example, state its key rule, then give one practical use case and one common pitfall.

## 12. Java Developer Note

Java Developer Note: Compare the intent rather than assuming a direct Java equivalent; JavaScript is dynamically typed and follows ECMAScript runtime semantics.

## 13. Quick Revision

| Topic | Revision |
|---|---|
| Feature | Object.entries() |
| Purpose | Convert an object's own enumerable string-keyed properties into key/value pairs. |
| Syntax | `const entries = Object.entries(object);` |
| Comparison | Object.entries vs Object.keys vs Object.values |
| Programs | 10 runnable examples |
| Practice | 15 unsolved problems |
| Interview | 10 Q&A |
