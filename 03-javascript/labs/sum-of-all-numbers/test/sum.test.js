import { sumAll } from "../src/sum.js";
import assert from 'node:assert/strict';
import test from 'node:test';

test("testing if the function produces correct results", () => {
    assert.equal(sumAll([4,1]), 10)
})