import {describe, it, expect} from 'vitest';
import {flattenArray, flattenToArray} from '../src/index';

describe('flattenArray()', () => 
{
	it('flattens nested arrays', () => 
	{
		expect(flattenArray([1, [2, [3, 4]]])).toEqual([1, 2, 3, 4]);
	});

	it('handles empty arrays', () => 
	{
		expect(flattenArray([[], [[]]])).toEqual([]);
	});

	it('returns array for non-array input', () => 
	{
		expect(flattenArray(123)).toEqual([123]);
	});
});

describe('flattenToArray()', () => 
{
	it('flattens arrays, sets, and maps', () => 
	{
		const data = [
			new Set([1, 2]),
			new Map([['a', 3]]),
			[4, [5]],
		];
		expect(flattenToArray(data)).toEqual([1, 2, 3, 4, 5]);
	});

	it('handles objects', () => 
	{
		expect(flattenToArray({a: 1, b: [2, 3]})).toEqual([1, 2, 3]);
	});

	it('returns array for primitive', () => 
	{
		expect(flattenToArray(123)).toEqual([123]);
	});
});
