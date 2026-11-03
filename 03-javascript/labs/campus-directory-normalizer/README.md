# Campus Directory Normalizer

## Overview

A JavaScript project focused on transforming nested university directory data into a structured format that is easier to search, manage, and process.

The project explores data normalization using JavaScript objects, arrays, loops, and lookup tables.

## Project Objectives

* Process nested university directory data.
* Extract department information.
* Generate or retrieve department identifiers.
* Organize departmental information into lookup objects.
* Develop a foundation for normalizing programs and instructor records.
* Practise working with structured data in JavaScript.

## Technologies

* JavaScript (ES6+)
* Node.js

## Project Structure

```text
campus-directory-normalizer/
├── data/
│   └── rawData.js
├── src/
│   └── index.js
├── test/
│   └── normalizeDirectory.test.js
└── README.md
```

## Data Model

The normalization process is designed around three main entities.

### Departments

Each department may contain:

```javascript
{
    id: "CIV",
    code: "CIV",
    name: "Civil Engineering",
    programsId: []
}
```

### Programs

Programs can be organized using unique identifiers and linked to their respective departments.

### Instructors

Instructor records can be indexed using identifiers or email addresses to support efficient lookups.

## Core Implementation

The following code demonstrates the department-normalization stage:

```javascript
function normalizeDirectory(rawData) {
    const departmentsById = {};
    const programsById = {};
    const instructorsById = {};
    const instructorsByEmail = {};

    const departmentEntries = Object.entries(rawData);

    for (let i = 0; i < departmentEntries.length; i++) {
        const [departmentName, departmentData] =
            departmentEntries[i];

        const departmentId =
            departmentData.Dept_code || `dept-${i + 1}`;

        departmentsById[departmentId] = {
            id: departmentId,
            code: departmentData.Dept_code,
            name: departmentName,
            programsId: []
        };
    }

    return {
        departmentsById,
        programsById,
        instructorsById,
        instructorsByEmail
    };
}
```

This is a foundational implementation. Program and instructor normalization can be added as the project develops.

## Key Concepts

### Object.entries()

Converts an object's enumerable properties into an array of key-value pairs.

### Destructuring

Extracts values from arrays or objects into separate variables.

### Lookup Objects

Store records using unique identifiers as keys.

Example:

```javascript
departmentsById["CIV"]
```

This enables direct access to a department record.

### Data Normalization

Organizes related information into distinct structures, helping reduce unnecessary duplication and simplify data retrieval.

## Testing

Tests should cover:

* Correct department extraction.
* Valid department identifiers.
* Missing department codes.
* Empty input data.
* Correct output structure.
* Program and instructor relationships as those features are implemented.

Run the tests using:

```bash
node --test labs/campus-directory-normalizer/test/
```

## Future Improvements

* Complete program normalization.
* Normalize instructor information.
* Add instructor email lookups.
* Validate input data.
* Detect duplicate identifiers.
* Implement automated unit tests.
* Explore database integration.

## Learning Outcome

This project provides practical experience in transforming nested JavaScript data into structured lookup objects.

It also introduces concepts relevant to backend development, data modeling, and database design.
