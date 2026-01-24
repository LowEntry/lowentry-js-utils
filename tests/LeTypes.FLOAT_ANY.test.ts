import {describe, it, expect} from 'vitest';
import {FLOAT_ANY} from '../src/LeTypes';

describe('FLOAT_ANY() - Happy Path', () => 
{
	it('returns first number', () => 
	{
		expect(FLOAT_ANY(1.5, 2.5)).toBe(1.5);
	});

	it('skips null, returns first valid', () => 
	{
		expect(FLOAT_ANY(null, 3.14, 2.71)).toBe(3.14);
	});

	it('skips undefined, returns first valid', () => 
	{
		expect(FLOAT_ANY(undefined, 10.1, 20.2)).toBe(10.1);
	});

	it('converts string to float', () => 
	{
		expect(FLOAT_ANY('1.23', 4.56)).toBe(1.23);
	});
});

describe('FLOAT_ANY() - Negative Inputs', () => 
{
	it('returns 0 when all null', () => 
	{
		expect(FLOAT_ANY(null, null)).toBe(0);
	});

	it('returns 0 when no arguments', () => 
	{
		expect(FLOAT_ANY()).toBe(0);
	});

	it('returns 0 when all NaN', () => 
	{
		expect(FLOAT_ANY(NaN, NaN)).toBe(0);
	});
});

describe('FLOAT_ANY() - Edge Cases', () => 
{
	it('uses first valid even if zero', () => 
	{
		// Legacy: returns first non-nullish, FLOAT(0) is 0
		expect(FLOAT_ANY(null, 0, 123)).toBe(0);
	});

	it('uses first valid even if negative', () => 
	{
		expect(FLOAT_ANY(-1.5, 2.5)).toBe(-1.5);
	});

	it('returns Infinity if first valid', () => 
	{
		expect(FLOAT_ANY(Infinity, 123)).toBe(Infinity);
	});

	it('returns 0 for NaN string', () => 
	{
		// Legacy: FLOAT('abc') returns 0, but FLOAT_ANY skips NaN results, so it returns 456
		expect(FLOAT_ANY(null, 'abc', 456)).toBe(456);
	});

	it('converts single-element array if first valid', () => 
	{
		expect(FLOAT_ANY([1.23], 4.56)).toBe(1.23);
	});
});
