# 06 — Default Parameters

## 1. What is this feature?

Fallback parameter values when an argument is missing or undefined.

This module moves from basic syntax to practical and interview-level examples.

## 2. Basic Syntax

```js
function greet(name = 'Guest') {}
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

**default parameters vs manual defaults**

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
| 01 | `01-basic-default.js` | Easy | basic default |
| 02 | `02-explicit-value.js` | Easy | provided argument overrides default |
| 03 | `03-undefined-triggers-default.js` | Easy | undefined behavior |
| 04 | `04-null-does-not.js` | Medium | null does not trigger default |
| 05 | `05-multiple-defaults.js` | Medium | multiple defaults |
| 06 | `06-dependent-default.js` | Medium | later default uses earlier parameter |
| 07 | `07-expression-default.js` | Medium-Hard | expression default |
| 08 | `08-function-call-default.js` | Hard | function as default source |
| 09 | `09-destructured-default.js` | Hard | defaults with destructuring |
| 10 | `10-real-world-example.js` | Real-world / Interview | configuration defaults |

## 11. Interview Questions

### Question 1
What is `Default Parameters`?

**Answer:** Fallback parameter values when an argument is missing or undefined.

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
How does it compare with `default parameters vs manual defaults`?

**Answer:** They overlap in some use cases but differ in semantics; choose based on return value, mutation, key/value behavior, iteration behavior, or failure handling.

### Question 10
How would you explain it in an interview?

**Answer:** Define it, show the smallest syntax example, state its key rule, then give one practical use case and one common pitfall.

## 12. Java Developer Note

Java Developer Note: Compare the intent rather than assuming a direct Java equivalent; JavaScript is dynamically typed and follows ECMAScript runtime semantics.

## 13. Quick Revision

| Topic | Revision |
|---|---|
| Feature | Default Parameters |
| Purpose | Fallback parameter values when an argument is missing or undefined. |
| Syntax | `function greet(name = 'Guest') {}` |
| Comparison | default parameters vs manual defaults |
| Programs | 10 runnable examples |
| Practice | 15 unsolved problems |
| Interview | 10 Q&A |
