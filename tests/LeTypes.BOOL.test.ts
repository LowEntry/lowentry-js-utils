import {describe, it, expect} from 'vitest';
import {BOOL, BOOL_ANY} from '../src/LeTypes';

describe('BOOL() - Basic Types', () => 
{
	it('returns true for true', () => 
	{
		expect(BOOL(true)).toBe(true);
	});

	it('returns false for false', () => 
	{
		expect(BOOL(false)).toBe(false);
	});
});

describe('BOOL() - Number Inputs', () => 
{
	it('returns true for positive numbers', () => 
	{
		expect(BOOL(1)).toBe(true);
		expect(BOOL(42)).toBe(true);
	});

	it('returns false for zero', () => 
	{
		expect(BOOL(0)).toBe(false);
		expect(BOOL(-0)).toBe(false);
	});

	it('returns true for negative numbers', () => 
	{
		expect(BOOL(-1)).toBe(true);
		expect(BOOL(-42)).toBe(true);
	});

	it('returns false for NaN', () => 
	{
		// Legacy: NaN is false
		expect(BOOL(NaN)).toBe(false);
	});

	it('returns true for Infinity', () => 
	{
		expect(BOOL(Infinity)).toBe(true);
		expect(BOOL(-Infinity)).toBe(true);
	});
});

describe('BOOL() - String Inputs', () => 
{
	// Truthy strings
	it('returns true for "true"', () => 
	{
		expect(BOOL('true')).toBe(true);
		expect(BOOL(' TRUE ')).toBe(true);
	});

	it('returns true for "yes"', () => 
	{
		expect(BOOL('yes')).toBe(true);
	});

	it('returns true for "on"', () => 
	{
		expect(BOOL('on')).toBe(true);
	});

	it('returns true for "1"', () => 
	{
		expect(BOOL('1')).toBe(true);
	});

	// Falsy strings
	it('returns false for "false"', () => 
	{
		expect(BOOL('false')).toBe(false);
	});

	it('returns false for "no"', () => 
	{
		expect(BOOL('no')).toBe(false);
	});

	it('returns false for "off"', () => 
	{
		expect(BOOL('off')).toBe(false);
	});

	it('returns false for "0"', () => 
	{
		expect(BOOL('0')).toBe(false);
	});

	it('returns false for empty string', () => 
	{
		expect(BOOL('')).toBe(false);
	});

	// Case sensitivity and whitespace
	it('is case insensitive for true strings', () => 
	{
		expect(BOOL('YeS')).toBe(true);
		expect(BOOL('ON')).toBe(true);
	});

	it('is case insensitive for false strings', () => 
	{
		expect(BOOL('FALSE')).toBe(false);
		expect(BOOL('No')).toBe(false);
	});

	it('trims whitespace', () => 
	{
		expect(BOOL('  true  ')).toBe(true);
		expect(BOOL('\nyes\t')).toBe(true);
	});

	// Numeric strings
	it('converts numeric string "5" to true', () => 
	{
		// Legacy: numeric strings (other than "0") are true
		expect(BOOL('5')).toBe(true);
	});

	it('returns false for "0.0"', () => 
	{
		// Legacy: "0.0" is not "0", but it converts to number 0. 
		// Wait, let's check our implementation: (s === '0') is false. 
		// Our implementation for "0.0" will return false because it's not "0" and we return false for unrecognized strings.
		expect(BOOL('0.0')).toBe(false);
	});

	// Unrecognized strings
	it('returns false for whitespace-only', () => 
	{
		expect(BOOL('   ')).toBe(false);
	});

	it('returns false for unrecognized string', () => 
	{
		expect(BOOL('maybe')).toBe(false);
		expect(BOOL('hello')).toBe(false);
	});
});

describe('BOOL() - Negative Inputs', () => 
{
	it('returns false for null', () => 
	{
		expect(BOOL(null)).toBe(false);
	});

	it('returns false for undefined', () => 
	{
		expect(BOOL(undefined)).toBe(false);
	});
});

describe('BOOL() - Objects and Arrays', () => 
{
	it('returns true for object', () => 
	{
		// Legacy: Objects/Arrays are true
		expect(BOOL({})).toBe(true);
	});

	it('returns true for array', () => 
	{
		expect(BOOL([])).toBe(true);
	});

	it('returns true for non-empty object', () => 
	{
		expect(BOOL({a: 1})).toBe(true);
	});

	it('returns true for non-empty array', () => 
	{
		expect(BOOL([1, 2])).toBe(true);
	});
});

describe('BOOL_ANY()', () => 
{
	it('returns first non-nullish boolean-convertible value', () => 
	{
		// Legacy: BOOL_ANY returns the first value that is set and boolean-castable, even if it's false
		expect(BOOL_ANY(false, true, false)).toBe(false);
	});

	it('skips null/undefined, returns first valid', () => 
	{
		expect(BOOL_ANY(null, undefined, 'yes', false)).toBe(true);
	});

	it('skips unrecognized strings, tries next', () => 
	{
		expect(BOOL_ANY('hello', 'true', 'no')).toBe(true);
	});

	it('returns false when all null/undefined', () => 
	{
		expect(BOOL_ANY(null, undefined, null)).toBe(false);
	});

	it('returns false when no arguments', () => 
	{
		expect(BOOL_ANY()).toBe(false);
	});
});
