import {describe, it, expect} from 'vitest';
import {IS_OBJECT} from '../src/index';

/**
 * IS_OBJECT() - Baseline Tests
 * Old behavior: (typeof value === 'object') && (value !== null) && !Array.isArray(value)
 */

describe('IS_OBJECT() - Happy Path', () => 
{
	it('returns true for plain object', () => 
	{
		expect(IS_OBJECT({a: 1})).toBe(true);
	});

	it('returns true for empty object', () => 
	{
		expect(IS_OBJECT({})).toBe(true);
	});

	it('returns true for custom class instance', () => 
	{
		class Custom 
		{}
		expect(IS_OBJECT(new Custom())).toBe(true);
	});

	it('returns true for Map', () => 
	{
		expect(IS_OBJECT(new Map())).toBe(true);
	});

	it('returns true for Set', () => 
	{
		expect(IS_OBJECT(new Set())).toBe(true);
	});

	it('returns true for Date', () => 
	{
		expect(IS_OBJECT(new Date())).toBe(true);
	});

	it('returns true for RegExp', () => 
	{
		expect(IS_OBJECT(/test/)).toBe(true);
	});

	it('returns true for Error', () => 
	{
		expect(IS_OBJECT(new Error())).toBe(true);
	});
});

describe('IS_OBJECT() - Negative Inputs', () => 
{
	it('returns false for null', () => 
	{
		expect(IS_OBJECT(null)).toBe(false);
	});

	it('returns false for undefined', () => 
	{
		expect(IS_OBJECT(undefined)).toBe(false);
	});

	it('returns false for string', () => 
	{
		expect(IS_OBJECT('object')).toBe(false);
	});

	it('returns false for number', () => 
	{
		expect(IS_OBJECT(123)).toBe(false);
	});

	it('returns false for boolean', () => 
	{
		expect(IS_OBJECT(true)).toBe(false);
	});

	it('returns false for function', () => 
	{
		expect(IS_OBJECT(() => 
		{})).toBe(false);
	});

	it('returns false for symbol', () => 
	{
		expect(IS_OBJECT(Symbol('test'))).toBe(false);
	});

	it('returns false for bigint', () => 
	{
		expect(IS_OBJECT(BigInt(123))).toBe(false);
	});
});

describe('IS_OBJECT() - Arrays NOT Objects', () => 
{
	it('returns false for array', () => 
	{
		expect(IS_OBJECT([1, 2, 3])).toBe(false);
	});

	it('returns false for empty array', () => 
	{
		expect(IS_OBJECT([])).toBe(false);
	});

	it('returns TRUE for typed array (they are considered objects, not arrays)', () => 
	{
		// TypedArrays: IS_ARRAY === false now, so IS_OBJECT === true
		expect(IS_OBJECT(new Uint8Array())).toBe(true);
		expect(IS_OBJECT(new Int32Array())).toBe(true);
		expect(IS_OBJECT(new Float64Array())).toBe(true);
	});
});

describe('IS_OBJECT() - Edge Cases', () => 
{
	it('returns true for frozen object', () => 
	{
		expect(IS_OBJECT(Object.freeze({a: 1}))).toBe(true);
	});

	it('returns true for sealed object', () => 
	{
		expect(IS_OBJECT(Object.seal({a: 1}))).toBe(true);
	});

	it('returns true for object with null prototype', () => 
	{
		expect(IS_OBJECT(Object.create(null))).toBe(true);
	});

	it('returns true for WeakMap', () => 
	{
		expect(IS_OBJECT(new WeakMap())).toBe(true);
	});

	it('returns true for WeakSet', () => 
	{
		expect(IS_OBJECT(new WeakSet())).toBe(true);
	});

	it('returns true for Promise', () => 
	{
		expect(IS_OBJECT(Promise.resolve())).toBe(true);
	});

	it('returns true for ArrayBuffer', () => 
	{
		expect(IS_OBJECT(new ArrayBuffer(10))).toBe(true);
	});
});

