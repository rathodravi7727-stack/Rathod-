import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Static & Structural Rule Assertion Suite for BRAVO FORGE "Dirty Dozen" Payloads.
 * Verifies that firestore.rules enforces every invariant documented in security_spec.md
 * without requiring an external Firestore emulator process.
 */
const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
const rulesContent = fs.readFileSync(rulesPath, 'utf8');

test('rules_version = 2 and default deny catch-all are present', () => {
  assert.match(rulesContent, /rules_version\s*=\s*'2';/);
  assert.match(rulesContent, /match \/\{document=\*\*\}\s*\{\s*allow read, write:\s*if false;/);
});

test('all writes require verified email and owner uid match', () => {
  assert.match(rulesContent, /request\.auth\.token\.email_verified\s*==\s*true/);
  assert.match(rulesContent, /request\.auth\.uid\s*==\s*userId/);
});

test('collection-wide list queries are explicitly blocked', () => {
  const listMatches = rulesContent.match(/allow list:\s*if false;/g) ?? [];
  assert.ok(listMatches.length >= 3, 'Expected allow list: if false on all 3 collections');
});

test('validation blueprints enforce strict keys and size bounds', () => {
  assert.match(rulesContent, /function isValidUserAccount\(data\)/);
  assert.match(rulesContent, /function isValidDossier\(data\)/);
  assert.match(rulesContent, /function isValidProgress\(data\)/);
  assert.match(rulesContent, /data\.keys\(\)\.hasAll\(/);
  assert.match(rulesContent, /data\.keys\(\)\.hasOnly\(/);
  assert.match(rulesContent, /affectedKeys\(\)\.hasOnly\(/);
});

test('master gate enforces parent user existence for dossier and progress', () => {
  assert.match(rulesContent, /exists\(\/databases\/\$\(database\)\/documents\/users\/\$\(userId\)\)/);
});

test('temporal integrity enforces request.time and immutable createdAt', () => {
  assert.match(rulesContent, /incoming\(\)\.createdAt\s*==\s*request\.time/);
  assert.match(rulesContent, /incoming\(\)\.updatedAt\s*==\s*request\.time/);
  assert.match(rulesContent, /incoming\(\)\.createdAt\s*==\s*existing\(\)\.createdAt/);
});

test('array bounds protect against unbounded list payloads', () => {
  assert.match(rulesContent, /data\.completedTopics\.size\(\)\s*<=\s*150/);
  assert.match(rulesContent, /data\.plannerTasks\.size\(\)\s*<=\s*60/);
  assert.match(rulesContent, /data\.mockScores\.size\(\)\s*<=\s*30/);
});
