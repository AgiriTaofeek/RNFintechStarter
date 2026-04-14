#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function readJson(p) {
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

function loadSemver() {
  try {
    return require('semver');
  } catch (err) {
    console.error('[compat-check] Missing dependency: semver');
    console.error('[compat-check] Install with: yarn add -D semver');
    process.exit(1);
  }
}

const cwd = process.cwd();
const pkgPath = path.join(cwd, 'package.json');
const compatPath = path.join(cwd, 'compatibility.json');

if (!fs.existsSync(pkgPath)) {
  console.error('[compat-check] package.json not found. Initialize the project first.');
  process.exit(1);
}

if (!fs.existsSync(compatPath)) {
  console.error('[compat-check] compatibility.json not found.');
  process.exit(1);
}

const semver = loadSemver();
const pkg = readJson(pkgPath);
const compat = readJson(compatPath);

const deps = {
  ...(pkg.dependencies || {}),
  ...(pkg.devDependencies || {}),
  ...(pkg.peerDependencies || {})
};

function normalizeRule(rule) {
  if (typeof rule === 'string') return { range: rule, exact: false };
  return { range: rule.range, exact: !!rule.exact };
}

function hasRangePrefix(range) {
  return range.startsWith('file:') || range.startsWith('workspace:') || range.startsWith('link:');
}

let failed = false;
const problems = [];

function checkOne(name, rule, required) {
  const actual = deps[name];
  if (!actual) {
    if (required) {
      failed = true;
      problems.push(`Missing required dependency: ${name}`);
    }
    return;
  }

  if (hasRangePrefix(actual)) {
    // Skip local/workspace deps to avoid false negatives
    return;
  }

  const { range, exact } = normalizeRule(rule);
  const actualRange = semver.validRange(actual);
  const allowedRange = semver.validRange(range);

  if (!actualRange || !allowedRange) {
    failed = true;
    problems.push(`Invalid semver range for ${name}: actual=${actual} allowed=${range}`);
    return;
  }

  if (exact && actual !== range) {
    failed = true;
    problems.push(`Exact version required for ${name}: expected ${range}, got ${actual}`);
    return;
  }

  if (!semver.intersects(actualRange, allowedRange, { includePrerelease: true })) {
    failed = true;
    problems.push(`Version out of range for ${name}: actual=${actual} allowed=${range}`);
  }
}

const required = compat.required || {};
const optional = compat.optional || {};

Object.keys(required).forEach((name) => checkOne(name, required[name], true));
Object.keys(optional).forEach((name) => checkOne(name, optional[name], false));

if (failed) {
  console.error('[compat-check] Compatibility check failed:');
  problems.forEach((p) => console.error(`- ${p}`));
  process.exit(1);
}

console.log('[compat-check] OK');
