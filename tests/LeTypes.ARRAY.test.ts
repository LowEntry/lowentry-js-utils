import {describe, it, expect} from 'vitest';
import {ARRAY} from '../src/index';

/**
 * ARRAY() - Baseline Tests
 * Old behavior: IS_ARRAY(value) ? value : ((typeof value !== 'undefined') ? [value] : [])
 * - If already array: return as-is
 * - If undefined: return empty array
 * - Otherwise: wrap in array
 */

describe('ARRAY() - Happy Path', () => 
{
	it('returns array unchanged', () => 
	{
		const arr = [1, 2, 3];
		expect(ARRAY(arr)).toBe(arr); // Same reference
	});

	it('wraps string in array', () => 
	{
		expect(ARRAY('hello')).toEqual(['hello']);
	});

	it('wraps number in array', () => 
	{
		expect(ARRAY(123)).toEqual([123]);
	});

	it('wraps boolean in array', () => 
	{
		expect(ARRAY(true)).toEqual([true]);
	});

	it('wraps object in array', () => 
	{
		const obj = {a: 1};
		expect(ARRAY(obj)).toEqual([obj]);
	});
});

describe('ARRAY() - Negative Inputs', () => 
{
	it('wraps null in array', () => 
	{
		expect(ARRAY(null)).toEqual([null]);
	});

	it('returns empty array for undefined', () => 
	{
		expect(ARRAY(undefined)).toEqual([]);
	});
});

describe('ARRAY() - Empty Values', () => 
{
	it('returns empty array unchanged', () => 
	{
		const arr: any[] = [];
		expect(ARRAY(arr)).toBe(arr);
	});

	it('wraps zero in array', () => 
	{
		expect(ARRAY(0)).toEqual([0]);
	});

	it('wraps empty string in array', () => 
	{
		expect(ARRAY('')).toEqual(['']);
	});

	it('wraps empty object in array', () => 
	{
		expect(ARRAY({})).toEqual([{}]);
	});
});

describe('ARRAY() - Boundary Values', () => 
{
	it('wraps NaN in array', () => 
	{
		const result = ARRAY(NaN);
		expect(Array.isArray(result)).toBe(true);
		expect(result.length).toBe(1);
		expect(Number.isNaN(result[0])).toBe(true);
	});

	it('wraps Infinity in array', () => 
	{
		expect(ARRAY(Infinity)).toEqual([Infinity]);
	});

	it('wraps -Infinity in array', () => 
	{
		expect(ARRAY(-Infinity)).toEqual([-Infinity]);
	});
});

describe('ARRAY() - Edge Cases', () => 
{
	it('returns sparse array unchanged', () => 
	{
		const sparse = [1,,3];
		expect(ARRAY(sparse)).toBe(sparse);
	});

	it('returns frozen array unchanged', () => 
	{
		const frozen = Object.freeze([1, 2]);
		expect(ARRAY(frozen)).toBe(frozen);
	});

	it('wraps function in array', () => 
	{
		const fn = () => 
		{};
		expect(ARRAY(fn)).toEqual([fn]);
	});

	it('wraps Symbol in array', () => 
	{
		const sym = Symbol('test');
		expect(ARRAY(sym)).toEqual([sym]);
	});

	it('wraps BigInt in array', () => 
	{
		expect(ARRAY(BigInt(123))).toEqual([BigInt(123)]);
	});

	it('returns very large array unchanged', () => 
	{
		const large = new Array(100000).fill(1);
		expect(ARRAY(large)).toBe(large);
	});

	it('wraps Map in array', () => 
	{
		const map = new Map();
		expect(ARRAY(map)).toEqual([map]);
	});

	it('wraps Set in array', () => 
	{
		const set = new Set();
		expect(ARRAY(set)).toEqual([set]);
	});

	it('wraps TypedArray in array', () => 
	{
		const typed = new Uint8Array([1, 2]);
		expect(ARRAY(typed)).toEqual([typed]);
	});
});


