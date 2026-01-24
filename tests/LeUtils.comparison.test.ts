import {describe, it, expect} from 'vitest';
import {compare, compareNumbers, compareNumericStrings, compareNaturalStrings, isEmptyObject, getObjectFieldsCount} from '../src/index';

/**
 * Comparison functions - for sorting
 */

describe('compare()', () => 
{
	it('returns -1 when a < b', () => 
	{
		expect(compare(1, 2)).toBe(-1);
		expect(compare('a', 'b')).toBe(-1);
	});

	it('returns 1 when a > b', () => 
	{
		expect(compare(2, 1)).toBe(1);
		expect(compare('b', 'a')).toBe(1);
	});

	it('returns 0 when a === b', () => 
	{
		expect(compare(5, 5)).toBe(0);
		expect(compare('hello', 'hello')).toBe(0);
	});

	it('handles null', () => 
	{
		expect(compare(null, null)).toBe(0);
		expect(compare(null, 1)).toBe(-1);
		expect(compare(1, null)).toBe(1);
	});

	it('handles undefined', () => 
	{
		expect(compare(undefined, undefined)).toBe(0);
	});
});

describe('compareNumbers()', () => 
{
	it('returns negative when a < b', () => 
	{
		expect(compareNumbers(1, 2)).toBeLessThan(0);
	});

	it('returns positive when a > b', () => 
	{
		expect(compareNumbers(2, 1)).toBeGreaterThan(0);
	});

	it('returns 0 when equal', () => 
	{
		expect(compareNumbers(5, 5)).toBe(0);
	});

	it('handles negatives', () => 
	{
		expect(compareNumbers(-5, -3)).toBeLessThan(0);
	});

	it('handles zero', () => 
	{
		expect(compareNumbers(0, 0)).toBe(0);
		expect(compareNumbers(-1, 0)).toBeLessThan(0);
	});

	it('handles Infinity', () => 
	{
		expect(compareNumbers(Infinity, 100)).toBeGreaterThan(0);
		expect(compareNumbers(-Infinity, 100)).toBeLessThan(0);
	});

	it('handles NaN returns NaN', () => 
	{
		const result = compareNumbers(NaN, 5);
		expect(Number.isNaN(result)).toBe(true);
	});
});

describe('compareNumericStrings()', () => 
{
	it('compares "1.0.0" vs "1.0.1"', () => 
	{
		expect(compareNumericStrings('1.0.0', '1.0.1')).toBeLessThan(0);
	});

	it('compares "1.10" vs "1.2"', () => 
	{
		expect(compareNumericStrings('1.10', '1.2')).toBeGreaterThan(0);
	});

	it('handles equal strings', () => 
	{
		expect(compareNumericStrings('1.2.3', '1.2.3')).toBe(0);
	});

	it('compares by length first (within each part)', () => 
	{
		expect(compareNumericStrings('1.10', '1.9')).toBeGreaterThan(0);
	});

	it('handles different number of parts', () => 
	{
		expect(compareNumericStrings('1.0', '1.0.1')).toBeLessThan(0);
	});

	it('handles whitespace in parts', () => 
	{
		expect(compareNumericStrings('1. 5', '1.5')).toBe(0);
	});
});

describe('compareNaturalStrings()', () => 
{
	it('sorts "file5.txt" before "file10.txt"', () => 
	{
		expect(compareNaturalStrings('file5.txt', 'file10.txt')).toBeLessThan(0);
	});

	it('sorts "file/5/test" before "file/10/test"', () => 
	{
		expect(compareNaturalStrings('file/5/test.txt', 'file/10/test.txt')).toBeLessThan(0);
	});

	it('handles no numbers', () => 
	{
		expect(compareNaturalStrings('abc', 'def')).toBeLessThan(0);
	});

	it('handles equal strings', () => 
	{
		expect(compareNaturalStrings('test', 'test')).toBe(0);
	});

	it('handles numbers vs letters', () => 
	{
		expect(compareNaturalStrings('5', 'a')).toBeLessThan(0);
	});

	it('handles empty strings', () => 
	{
		expect(compareNaturalStrings('', '')).toBe(0);
		expect(compareNaturalStrings('', 'a')).toBeLessThan(0);
	});

	it('handles special characters', () => 
	{
		expect(compareNaturalStrings('a', '_')).toBeGreaterThan(0);
	});
});

describe('compareNumericStrings() - Edge Cases', () => 
{
	it('handles various numeric strings', () => 
	{
		expect(compareNumericStrings('1.2.3', '1.2.4')).toBeLessThan(0);
		expect(compareNumericStrings('1.10', '1.2')).toBeGreaterThan(0);
		expect(compareNumericStrings(' 1.1 ', '1.1')).toBe(0);
	});

	it('handles different number of parts', () => 
	{
		expect(compareNumericStrings('1.2', '1.2.0')).toBeLessThan(0);
	});
});

describe('isEmptyObject() / getObjectFieldsCount() - Edge Cases', () => 
{
	it('handles objects with inherited properties', () => 
	{
		const proto = {a: 1};
		const obj = Object.create(proto);
		expect(isEmptyObject(obj)).toBe(true);
		expect(getObjectFieldsCount(obj)).toBe(0);
    
		obj.b = 2;
		expect(isEmptyObject(obj)).toBe(false);
		expect(getObjectFieldsCount(obj)).toBe(1);
	});

	it('handles null/undefined gracefully', () => 
	{
		// Current implementation might crash or return true/0
		// Let's see what happens - actually it just returns true/0
		expect(isEmptyObject(null)).toBe(true);
		expect(getObjectFieldsCount(undefined)).toBe(0);
	});
});


