import {describe, it, expect} from 'vitest';
import {FLOAT} from '../src/index';

/**
 * FLOAT() - Baseline Tests
 * Old behavior: +value if not NaN, else 0
 * - Unary + converts to number
 * - If result is NaN: return 0
 * - Otherwise: return the number
 */

describe('FLOAT() - Happy Path', () => 
{
	it('returns number unchanged', () => 
	{
		expect(FLOAT(123.45)).toBe(123.45);
	});

	it('converts string number to float', () => 
	{
		expect(FLOAT('123.45')).toBe(123.45);
	});

	it('converts integer string to float', () => 
	{
		expect(FLOAT('123')).toBe(123);
	});

	it('converts boolean to float', () => 
	{
		expect(FLOAT(true)).toBe(1);
		expect(FLOAT(false)).toBe(0);
	});
});

describe('FLOAT() - Negative Inputs', () => 
{
	it('returns 0 for null', () => 
	{
		expect(FLOAT(null)).toBe(0);
	});

	it('returns 0 for undefined', () => 
	{
		expect(FLOAT(undefined)).toBe(0);
	});

	it('returns 0 for non-numeric string', () => 
	{
		expect(FLOAT('hello')).toBe(0);
	});

	it('returns 0 for object', () => 
	{
		expect(FLOAT({})).toBe(0);
	});

	it('returns 0 for array (non-numeric)', () => 
	{
		expect(FLOAT([1, 2])).toBe(0); // '1,2' converts to NaN
	});
});

describe('FLOAT() - Empty Values', () => 
{
	it('converts empty string to 0', () => 
	{
		expect(FLOAT('')).toBe(0);
	});

	it('converts empty array to 0', () => 
	{
		expect(FLOAT([])).toBe(0); // +[] === 0 in JavaScript
	});

	it('returns 0 for zero', () => 
	{
		expect(FLOAT(0)).toBe(0);
	});
});

describe('FLOAT() - Boundary Values', () => 
{
	it('returns 0 for NaN', () => 
	{
		expect(FLOAT(NaN)).toBe(0);
	});

	it('returns Infinity for Infinity', () => 
	{
		expect(FLOAT(Infinity)).toBe(Infinity);
	});

	it('returns -Infinity for -Infinity', () => 
	{
		expect(FLOAT(-Infinity)).toBe(-Infinity);
	});

	it('handles Number.MAX_VALUE', () => 
	{
		expect(FLOAT(Number.MAX_VALUE)).toBe(Number.MAX_VALUE);
	});

	it('handles Number.MIN_VALUE', () => 
	{
		expect(FLOAT(Number.MIN_VALUE)).toBe(Number.MIN_VALUE);
	});

	it('handles -0', () => 
	{
		expect(FLOAT(-0)).toBe(-0);
	});

	it('converts large number string', () => 
	{
		expect(FLOAT('999999999999')).toBe(999999999999);
	});

	it('handles scientific notation string', () => 
	{
		expect(FLOAT('1.5e10')).toBe(15000000000);
	});
});

describe('FLOAT() - Edge Cases', () => 
{
	it('converts negative number string', () => 
	{
		expect(FLOAT('-456.78')).toBe(-456.78);
	});

	it('converts string with leading zeros', () => 
	{
		expect(FLOAT('007.5')).toBe(7.5);
	});

	it('converts string with whitespace', () => 
	{
		expect(FLOAT('  123.45  ')).toBe(123.45);
	});

	it('returns 0 for string with letters', () => 
	{
		expect(FLOAT('123abc')).toBe(0); // +converts to NaN
	});

	it('converts single-element numeric array', () => 
	{
		expect(FLOAT([42])).toBe(42); // +[42] === 42
	});

	it('converts array with single string number', () => 
	{
		expect(FLOAT(['123'])).toBe(123);
	});

	it('returns 0 for multi-element array', () => 
	{
		expect(FLOAT([1, 2])).toBe(0); // +'1,2' is NaN
	});

	it('converts Date to number (timestamp)', () => 
	{
		const date = new Date('2024-01-01T00:00:00.000Z');
		expect(FLOAT(date)).toBe(date.getTime());
	});

	it('converts Symbol description to float if possible', () => 
	{
		expect(FLOAT(Symbol('123.45'))).toBe(123.45);
		expect(FLOAT(Symbol('test'))).toBe(0);
	});

	it('converts BigInt to number', () => 
	{
		expect(FLOAT(BigInt(123))).toBe(123);
		expect(FLOAT(BigInt(Number.MAX_SAFE_INTEGER) + 1n)).toBe(Number.MAX_SAFE_INTEGER);
	});

	it('handles very small decimal', () => 
	{
		expect(FLOAT(0.00000001)).toBe(0.00000001);
	});

	it('handles negative zero string', () => 
	{
		expect(FLOAT('-0')).toBe(-0);
	});
});

