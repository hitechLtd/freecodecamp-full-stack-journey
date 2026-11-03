# Unique Array Union

## Overview

A JavaScript algorithm that combines two or more arrays into a single array containing only unique values while preserving the order of their first occurrence.

This project is part of my JavaScript algorithm practice and focuses on array manipulation, iteration, and duplicate detection.

## Objectives

* Accept two or more arrays as function arguments.
* Combine elements from all provided arrays.
* Remove duplicate values.
* Preserve the original order of first occurrence.
* Return a new array without modifying the original arrays.

## Technologies

* JavaScript (ES6+)
* Node.js
* Node.js built-in test runner

## Project Structure

```text
unique-array-union/
├── src/
│   └── index.js
├── test/
│   └── uniteUnique.test.js
└── README.md
```

## Implementation

```javascript
function uniteUnique(...arrays) {
    const result = [];

    for (let i = 0; i < arrays.length; i++) {
        for (let j = 0; j < arrays[i].length; j++) {
            const current = arrays[i][j];

            if (!result.includes(current)) {
                result.push(current);
            }
        }
    }

    return result;
}

export default uniteUnique;
```

## Example Usage

```javascript
import uniteUnique from "./src/index.js";

const result = uniteUnique(
    [1, 3, 2],
    [5, 2, 1, 4],
    [2, 1]
);

console.log(result);
```

Expected output:

```text
[1, 3, 2, 5, 4]
```

## How It Works

1. The rest parameter (`...arrays`) collects all arguments into an array.
2. The outer loop iterates through the provided arrays.
3. The inner loop accesses each element.
4. The `includes()` method checks whether an element already exists in the result.
5. Unique elements are added using `push()`.
6. The function returns the resulting array.

## Testing

Run the following command from the repository root, assuming the root `package.json` has a compatible test script:

```bash
npm test
```

Alternatively, run this lab's tests directly:

```bash
node --test labs/unique-array-union/test/uniteUnique.test.js
```

## Time Complexity

For the loop-based implementation:

* **Time complexity:** O(N²) in the worst case, where N is the total number of input elements.
* **Space complexity:** O(N), for storing the unique results.

The `includes()` method performs a linear search through the result array, which can make the algorithm slower for large inputs.

## Concepts Practised

* JavaScript functions
* Rest parameters
* Arrays and nested loops
* Conditional statements
* `includes()` and `push()`
* Duplicate removal
* Algorithm complexity

## Future Improvements

* Implement the algorithm using `Set`.
* Compare loop-based and modern JavaScript solutions.
* Add automated tests for edge cases.
* Explore performance differences for large arrays.

## Learning Outcome

This project strengthened my understanding of combining arrays, preventing duplicates, preserving insertion order, and designing reusable JavaScript functions.
