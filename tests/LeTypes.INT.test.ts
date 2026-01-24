import {describe, it, expect} from 'vitest';
import {INT} from '../src/index';

/**
 * INT() - Baseline Tests
 * Old behavior: Math.round(FLOAT(value))
 */

describe('INT() - Happy Path', () => 
{
	it('returns integer unchanged', () => 
	{
		expect(INT(123)).toBe(123);
	});

	it('rounds float to integer', () => 
	{
		expect(INT(123.7)).toBe(124);
		expect(INT(123.4)).toBe(123);
		expect(INT(123.5)).toBe(124);
	});

	it('converts string number to integer', () => 
	{
		expect(INT('123')).toBe(123);
	});

	it('converts and rounds float string', () => 
	{
		expect(INT('123.7')).toBe(124);
	});
});

describe('INT() - Negative Inputs', () => 
{
	it('returns 0 for null', () => 
	{
		expect(INT(null)).toBe(0);
	});

	it('returns 0 for undefined', () => 
	{
		expect(INT(undefined)).toBe(0);
	});

	it('returns 0 for non-numeric string', () => 
	{
		expect(INT('hello')).toBe(0);
	});
});

describe('INT() - Negative Numbers', () => 
{
	it('handles negative integer', () => 
	{
		expect(INT(-456)).toBe(-456);
	});

	it('rounds negative float', () => 
	{
		expect(INT(-123.7)).toBe(-124);
		expect(INT(-123.4)).toBe(-123);
		expect(INT(-123.5)).toBe(-123); // Math.round rounds towards positive infinity
	});
});

describe('INT() - Boundary Values', () => 
{
	it('returns 0 for NaN', () => 
	{
		expect(INT(NaN)).toBe(0);
	});

	it('returns Infinity for Infinity (rounds to Infinity)', () => 
	{
		expect(INT(Infinity)).toBe(Infinity);
	});

	it('returns -Infinity for -Infinity', () => 
	{
		expect(INT(-Infinity)).toBe(-Infinity);
	});

	it('handles Number.MAX_VALUE', () => 
	{
		expect(INT(Number.MAX_VALUE)).toBe(Number.MAX_VALUE);
	});

	it('handles -0', () => 
	{
		expect(INT(-0)).toBe(-0);
	});
});

describe('INT() - Edge Cases', () => 
{
	it('rounds 0.5 up', () => 
	{
		expect(INT(0.5)).toBe(1);
	});

	it('rounds -0.5 towards positive infinity', () => 
	{
		expect(INT(-0.5)).toBe(-0); // Math.round(-0.5) = -0
	});

	it('handles very large float', () => 
	{
		expect(INT(999999999999.9)).toBe(1000000000000);
	});

	it('converts Symbol description to int if possible', () => 
	{
		expect(INT(Symbol('123'))).toBe(123);
		expect(INT(Symbol('test'))).toBe(0);
	});

	it('converts BigInt to number', () => 
	{
		expect(INT(BigInt(123))).toBe(123);
		expect(INT(BigInt(Number.MAX_SAFE_INTEGER) + 1n)).toBe(Number.MAX_SAFE_INTEGER);
	});
});

