# Sum All Numbers

## Overview

A JavaScript algorithm that calculates the sum of all integers between two given numbers, including both endpoints.

The algorithm works regardless of the order in which the two numbers are provided.

## Objectives

* Create a function named `sumAll`.
* Accept an array containing two integers.
* Identify the minimum and maximum values.
* Calculate the sum of all integers within the range.
* Return the calculated sum.

## Technologies

* JavaScript (ES6+)
* Node.js
* Node.js built-in test runner

## Project Structure

```text
sum-all-numbers/
├── src/
│   └── index.js
├── test/
│   └── sum.test.js
└── README.md
```

## Implementation

```javascript
function sumAll(arr) {
    const min = Math.min(arr[0], arr[1]);
    const max = Math.max(arr[0], arr[1]);

    let sum = 0;

    for (let i = min; i <= max; i++) {
        sum += i;
    }

    return sum;
}

export default sumAll;
```

## Example Usage

```javascript
import sumAll from "./src/index.js";

console.log(sumAll([1, 4]));
console.log(sumAll([4, 1]));
console.log(sumAll([5, 10]));
```

Expected output:

```text
10
10
45
```

## How It Works

### Step 1: Find the minimum

```javascript
const min = Math.min(arr[0], arr[1]);
```

This identifies the smaller number.

### Step 2: Find the maximum

```javascript
const max = Math.max(arr[0], arr[1]);
```

This identifies the larger number.

### Step 3: Calculate the sum

```javascript
let sum = 0;

for (let i = min; i <= max; i++) {
    sum += i;
}
```

The loop iterates from the minimum to the maximum value, adding each integer to the running total.

### Step 4: Return the result

```javascript
return sum;
```

## Testing

Run all repository tests:

```bash
npm test
```

Or run the individual test file:

```bash
node --test labs/sum-all-numbers/test/sum.test.js
```

## Time Complexity

For integer inputs:

* **Time complexity:** O(D), where D = |a − b| + 1.
* **Space complexity:** O(1).

The algorithm uses a single loop and stores only a few variables.

## Alternative Mathematical Approach

The sum of consecutive integers can also be calculated using:

$$
S = \frac{n(a+b)}{2}
$$

Where:

* `a` is the minimum value.
* `b` is the maximum value.
* `n = b - a + 1` is the number of integers.

JavaScript implementation:

```javascript
function sumAll(arr) {
    const min = Math.min(...arr);
    const max = Math.max(...arr);

    const count = max - min + 1;

    return (count * (min + max)) / 2;
}
```

This approach has O(1) time complexity for ordinary fixed-size JavaScript numbers.

## Concepts Practised

* Functions and parameters
* Array indexing
* `Math.min()` and `Math.max()`
* For loops
* Accumulator variables
* Arithmetic sequences
* Algorithm optimization

## Learning Outcome

This project improved my understanding of iteration, mathematical reasoning, range calculations, and algorithm efficiency.
