# 53 — Object Property Shorthand

## 1. What is this feature?

Create object properties directly from variables with matching names.

This module progresses from beginner examples to practical and interview-level usage.

## 2. Basic Syntax

```js
const obj = { name };
```

## 3. Why was it introduced?

It reduces boilerplate and expresses common JavaScript intent more clearly than older/manual patterns.

## 4. How does it work?

Study the feature's inputs, return value, mutation behavior, and edge cases. Each runnable program isolates one specific behavior.

## 5. When should we use it?

Use it when it improves readability and precisely matches the behavior you need.

## 6. When should we avoid it?

Avoid clever usage that obscures intent. For deep updates, complex validation, advanced parsing, or security-sensitive tasks, use a more explicit technique when appropriate.

## 7. Important Rules

- Understand whether the feature mutates or returns a new value.
- Check no-match, nullish, falsy, and out-of-range behavior where relevant.
- Spread/rest operations are shallow.
- BigInt cannot be mixed directly with Number in arithmetic.
- Weak or GC-related concepts must never depend on garbage-collection timing.
- Newer ECMAScript APIs require a compatible runtime.

## 8. Common Mistakes

### Mistake 1 — Confusing related features

**Incorrect:** treating `Object Property Shorthand` as identical to `shorthand vs explicit property assignment`.

**Correct:** compare inputs, outputs, mutation, and edge-case behavior first.

### Mistake 2 — Ignoring special values

**Incorrect:** assuming `0`, `false`, `""`, `null`, and `undefined` behave the same.

**Correct:** use the exact operator/API whose semantics match the requirement.

### Mistake 3 — Assuming deep copying

**Incorrect:** assuming rest/spread clones nested objects deeply.

**Correct:** copy nested levels explicitly when needed.

## 9. Edge Cases

Review empty inputs, missing values, invalid indexes, nested references, callback return shapes, and special numeric values in the runnable examples.

## 10. Related Feature Comparison

**shorthand vs explicit property assignment**

Compare:
- syntax
- accepted input
- returned result
- mutation behavior
- fallback/failure behavior
- common use case

## 11. Program Index

| # | File | Difficulty | Main Concept |
|---|---|---|---|
| 01 | `01-basic.js` | Easy | basic shorthand |
| 02 | `02-multiple.js` | Easy | multiple shorthand properties |
| 03 | `03-function-local.js` | Easy | build object from locals |
| 04 | `04-api-payload.js` | Medium | payload creation |
| 05 | `05-config.js` | Medium | configuration object |
| 06 | `06-computed-value.js` | Medium | shorthand with derived variable |
| 07 | `07-return-dto.js` | Medium-Hard | DTO-style return |
| 08 | `08-nested-build.js` | Hard | nested object with shorthand |
| 09 | `09-array-map.js` | Hard | shorthand in mapping |
| 10 | `10-real-world-example.js` | Real-world / Interview | application data object |

## 12. Interview Questions

### Question 1
What is `Object Property Shorthand`?

**Answer:** Create object properties directly from variables with matching names.

### Question 2
What is its basic syntax?

**Answer:** `const obj = { name };`

### Question 3
What problem does it solve?

**Answer:** It provides a concise modern ECMAScript form for a common programming task.

### Question 4
What does it return?

**Answer:** The exact return type depends on the feature; the examples show it explicitly.

### Question 5
Does it mutate the original value?

**Answer:** Some features do and some do not. Check the feature-specific examples and comparison section.

### Question 6
What is a common mistake?

**Answer:** Confusing its semantics with a similar operator or method.

### Question 7
What edge case should you remember?

**Answer:** Missing values, empty inputs, special falsy/nullish values, shallow copying, or index behavior depending on the feature.

### Question 8
When would you use it in production?

**Answer:** When its semantics match the requirement and it improves readability over a manual alternative.

### Question 9
How does it compare with `shorthand vs explicit property assignment`?

**Answer:** They may look similar but differ in behavior, return value, or mutation rules.

### Question 10
How would you explain it in an interview?

**Answer:** Define it, show syntax, state the main rule, give one real-world use case, and mention one pitfall.

## 13. Java Developer Note

Relate the intent to familiar Java concepts where useful, but do not assume direct equivalence because JavaScript is dynamically typed and follows ECMAScript runtime semantics.

## 14. Quick Revision

| Topic | Value |
|---|---|
| Feature | Object Property Shorthand |
| Purpose | Create object properties directly from variables with matching names. |
| Syntax | `const obj = { name };` |
| Comparison | shorthand vs explicit property assignment |
| Runnable programs | 10 |
| Practice problems | 15 |
| Interview Q&A | 10 |
