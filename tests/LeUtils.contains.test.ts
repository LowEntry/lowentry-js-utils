import {describe, it, expect} from 'vitest';
import {contains, find, findIndex, findIndexValue} from '../src/index';

/**
 * Search/contains functions
 */

describe('contains()', () => 
{
	it('finds value in array', () => 
	{
		expect(contains([1, 2, 3], 2)).toBe(true);
	});

	it('returns false if not found', () => 
	{
		expect(contains([1, 2, 3], 5)).toBe(false);
	});

	it('finds value in object', () => 
	{
		expect(contains({a: 1, b: 2}, 2)).toBe(true);
	});

	it('compares by string casting', () => 
	{
		expect(contains([1, 2, 3], '2')).toBe(true); // '2' === '2'
	});

	it('handles null collection', () => 
	{
		expect(contains(null, 1)).toBe(false);
	});
});

describe('findIndex()', () => 
{
	it('finds index in array', () => 
	{
		expect(findIndex([10, 20, 30], (v: unknown) => (v as number) === 20)).toBe(1);
	});

	it('returns null if not found', () => 
	{
		expect(findIndex([1, 2, 3], (v: unknown) => (v as number) === 99)).toBe(null);
	});

	it('finds key in object', () => 
	{
		const result = findIndex({a: 1, b: 2}, (v: unknown) => (v as number) === 2);
		expect(result).toBe('b');
	});
});

describe('find()', () => 
{
	it('finds value in array', () => 
	{
		expect(find([10, 20, 30], (v: unknown) => (v as number) === 20)).toBe(20);
	});

	it('returns null if not found', () => 
	{
		expect(find([1, 2, 3], (v: unknown) => (v as number) === 99)).toBe(null);
	});
});

describe('findIndexValue()', () => 
{
	it('returns index and value', () => 
	{
		const result = findIndexValue([10, 20, 30], (v: unknown) => (v as number) === 20);
		expect(result).toEqual({index: 1, value: 20});
	});

	it('returns null if not found', () => 
	{
		expect(findIndexValue([1, 2, 3], (v: unknown) => (v as number) === 99)).toBe(null);
	});
});


