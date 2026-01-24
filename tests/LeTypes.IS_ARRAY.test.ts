import {describe, it, expect} from 'vitest';
import {IS_ARRAY} from '../src/index';

/**
 * IS_ARRAY() - Baseline Tests
 * Old behavior: Array.isArray(value)
 */

describe('IS_ARRAY() - Happy Path', () => 
{
	it('returns true for array', () => 
	{
		expect(IS_ARRAY([1, 2, 3])).toBe(true);
	});

	it('returns true for empty array', () => 
	{
		expect(IS_ARRAY([])).toBe(true);
	});

	it('returns false for typed array', () => 
	{
		expect(IS_ARRAY(new Uint8Array([1, 2]))).toBe(false);
	});

	it('returns true for array created with Array()', () => 
	{
		expect(IS_ARRAY(Array(5))).toBe(true);
	});

	it('returns true for array created with Array.from()', () => 
	{
		expect(IS_ARRAY(Array.from({length: 3}))).toBe(true);
	});
});

describe('IS_ARRAY() - Negative Inputs', () => 
{
	it('returns false for null', () => 
	{
		expect(IS_ARRAY(null)).toBe(false);
	});

	it('returns false for undefined', () => 
	{
		expect(IS_ARRAY(undefined)).toBe(false);
	});

	it('returns false for object', () => 
	{
		expect(IS_ARRAY({})).toBe(false);
	});

	it('returns false for string', () => 
	{
		expect(IS_ARRAY('array')).toBe(false);
	});

	it('returns false for number', () => 
	{
		expect(IS_ARRAY(123)).toBe(false);
	});

	it('returns false for boolean', () => 
	{
		expect(IS_ARRAY(true)).toBe(false);
	});
});

describe('IS_ARRAY() - Edge Cases', () => 
{
	it('returns false for array-like object', () => 
	{
		const arrayLike = {0: 'a', 1: 'b', length: 2};
		expect(IS_ARRAY(arrayLike)).toBe(false);
	});

	it('returns false for arguments object', () =>
	{
		function test(..._args: unknown[]): void
		{
			// eslint-disable-next-line prefer-rest-params
			expect(IS_ARRAY(arguments)).toBe(false);
		}
		test(1, 2, 3);
	});

	it('returns true for sparse array', () => 
	{
		expect(IS_ARRAY([1,,3])).toBe(true);
	});

	it('returns true for array with holes', () => 
	{
		const arr = new Array(5);
		expect(IS_ARRAY(arr)).toBe(true);
	});

	it('returns true for frozen array', () => 
	{
		expect(IS_ARRAY(Object.freeze([1, 2]))).toBe(true);
	});

	it('returns true for sealed array', () => 
	{
		expect(IS_ARRAY(Object.seal([1, 2]))).toBe(true);
	});

	it('returns false for Map', () => 
	{
		expect(IS_ARRAY(new Map())).toBe(false);
	});

	it('returns false for Set', () => 
	{
		expect(IS_ARRAY(new Set())).toBe(false);
	});

	it('returns true for Array subclass', () => 
	{
		class MyArray extends Array 
		{}
		expect(IS_ARRAY(new MyArray())).toBe(true);
	});
});


