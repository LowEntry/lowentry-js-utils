import {describe, it, expect} from 'vitest';
import {OBJECT} from '../src/index';

/**
 * OBJECT() - Baseline Tests
 * Old behavior: IS_OBJECT(value) ? value : {}
 * - If object: return as-is
 * - Otherwise: return empty object
 */

describe('OBJECT() - Happy Path', () => 
{
	it('returns object unchanged', () => 
	{
		const obj = {a: 1};
		expect(OBJECT(obj)).toBe(obj); // Same reference
	});

	it('returns Map unchanged', () => 
	{
		const map = new Map();
		expect(OBJECT(map)).toBe(map);
	});

	it('returns Set unchanged', () => 
	{
		const set = new Set();
		expect(OBJECT(set)).toBe(set);
	});

	it('returns Date unchanged', () => 
	{
		const date = new Date();
		expect(OBJECT(date)).toBe(date);
	});
});

describe('OBJECT() - Negative Inputs', () => 
{
	it('returns empty object for null', () => 
	{
		expect(OBJECT(null)).toEqual({});
	});

	it('returns empty object for undefined', () => 
	{
		expect(OBJECT(undefined)).toEqual({});
	});

	it('returns empty object for string', () => 
	{
		expect(OBJECT('test')).toEqual({});
	});

	it('returns empty object for number', () => 
	{
		expect(OBJECT(123)).toEqual({});
	});

	it('returns empty object for boolean', () => 
	{
		expect(OBJECT(true)).toEqual({});
	});

	it('returns empty object for array', () => 
	{
		expect(OBJECT([1, 2])).toEqual({});
	});
});

describe('OBJECT() - Empty Values', () => 
{
	it('returns empty object unchanged', () => 
	{
		const empty = {};
		expect(OBJECT(empty)).toBe(empty);
	});

	it('returns empty object for zero', () => 
	{
		expect(OBJECT(0)).toEqual({});
	});

	it('returns empty object for empty string', () => 
	{
		expect(OBJECT('')).toEqual({});
	});

	it('returns empty object for empty array', () => 
	{
		expect(OBJECT([])).toEqual({});
	});
});

describe('OBJECT() - Edge Cases', () => 
{
	it('returns frozen object unchanged', () => 
	{
		const frozen = Object.freeze({a: 1});
		expect(OBJECT(frozen)).toBe(frozen);
	});

	it('returns object with null prototype unchanged', () => 
	{
		const obj = Object.create(null);
		expect(OBJECT(obj)).toBe(obj);
	});

	it('returns empty object for function', () => 
	{
		expect(OBJECT(() => 
		{})).toEqual({});
	});

	it('returns empty object for Symbol', () => 
	{
		expect(OBJECT(Symbol('test'))).toEqual({});
	});

	it('returns empty object for BigInt', () => 
	{
		expect(OBJECT(BigInt(123))).toEqual({});
	});
});


