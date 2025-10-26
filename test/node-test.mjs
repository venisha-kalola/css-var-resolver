// Minimal Node test for SSR fallback behavior
import assert from 'node:assert/strict';
import { cssVar } from '../dist/index.js';

// In Node (no DOM), cssVar should return the fallback exactly
assert.equal(cssVar('--primary-color', '#000'), '#000');
assert.equal(cssVar('spacing-unit', '8px'), '8px');

console.log('node-test.mjs: OK');
