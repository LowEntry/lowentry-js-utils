import {describe, it, expect} from 'vitest';
import {ISSET} from '../src/index';

/**
 * ISSET() - Baseline Tests
 * 
 * Old behavior: Returns true if value is not undefined and not null
 * Formula: (typeof value !== 'undefined') && (value !== null)
 */

describe('ISSET() - Happy Path', () => 
{
	it('returns true for string', () => 
	{
		expect(ISSET('hello')).toBe(true);
	});

	it('returns true for number', () => 
	{
		expect(ISSET(123)).toBe(true);
	});

	it('returns true for boolean', () => 
	{
		expect(ISSET(true)).toBe(true);
		expect(ISSET(false)).toBe(true);
	});

	it('returns true for object', () => 
	{
		expect(ISSET({})).toBe(true);
	});

	it('returns true for array', () => 
	{
		expect(ISSET([])).toBe(true);
	});

	it('returns true for function', () => 
	{
		expect(ISSET(() => 
		{})).toBe(true);
	});
});

describe('ISSET() - Negative Inputs', () => 
{
	it('returns false for null', () => 
	{
		expect(ISSET(null)).toBe(false);
	});

	it('returns false for undefined', () => 
	{
		expect(ISSET(undefined)).toBe(false);
	});
});

describe('ISSET() - Empty Values', () => 
{
	it('returns true for empty string', () => 
	{
		expect(ISSET('')).toBe(true);
	});

	it('returns true for zero', () => 
	{
		expect(ISSET(0)).toBe(true);
	});

	it('returns true for empty array', () => 
	{
		expect(ISSET([])).toBe(true);
	});

	it('returns true for empty object', () => 
	{
		expect(ISSET({})).toBe(true);
	});
});

describe('ISSET() - Boundary Values', () => 
{
	it('returns true for NaN', () => 
	{
		expect(ISSET(NaN)).toBe(true);
	});

	it('returns true for Infinity', () => 
	{
		expect(ISSET(Infinity)).toBe(true);
	});

	it('returns true for -Infinity', () => 
	{
		expect(ISSET(-Infinity)).toBe(true);
	});

	it('returns true for -0', () => 
	{
		expect(ISSET(-0)).toBe(true);
	});
});

describe('ISSET() - Edge Cases', () => 
{
	it('returns true for Symbol', () => 
	{
		expect(ISSET(Symbol('test'))).toBe(true);
	});

	it('returns true for BigInt', () => 
	{
		expect(ISSET(BigInt(123))).toBe(true);
	});

	it('returns true for Date', () => 
	{
		expect(ISSET(new Date())).toBe(true);
	});

	it('returns true for RegExp', () => 
	{
		expect(ISSET(/test/)).toBe(true);
	});

	it('returns true for Error', () => 
	{
		expect(ISSET(new Error('test'))).toBe(true);
	});

	it('returns true for Map', () => 
	{
		expect(ISSET(new Map())).toBe(true);
	});

	it('returns true for Set', () => 
	{
		expect(ISSET(new Set())).toBe(true);
	});

	it('returns true for WeakMap', () => 
	{
		expect(ISSET(new WeakMap())).toBe(true);
	});

	it('returns true for WeakSet', () => 
	{
		expect(ISSET(new WeakSet())).toBe(true);
	});

	it('returns true for Promise', () => 
	{
		expect(ISSET(Promise.resolve())).toBe(true);
	});

	it('returns true for TypedArray', () => 
	{
		expect(ISSET(new Uint8Array([1, 2, 3]))).toBe(true);
	});

	it('returns true for ArrayBuffer', () => 
	{
		expect(ISSET(new ArrayBuffer(10))).toBe(true);
	});

	it('returns true for frozen object', () => 
	{
		expect(ISSET(Object.freeze({}))).toBe(true);
	});

	it('returns true for sealed object', () => 
	{
		expect(ISSET(Object.seal({}))).toBe(true);
	});

	it('returns true for object with null prototype', () => 
	{
		expect(ISSET(Object.create(null))).toBe(true);
	});
});


