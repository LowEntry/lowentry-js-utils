import {describe, it, expect} from 'vitest';
import {INT_ANY} from '../src/LeTypes';

describe('INT_ANY() - Happy Path', () => 
{
	it('returns first integer', () => 
	{
		expect(INT_ANY(10, 20)).toBe(10);
	});

	it('rounds first float', () => 
	{
		expect(INT_ANY(10.6, 20)).toBe(11);
	});

	it('skips null, returns first valid', () => 
	{
		expect(INT_ANY(null, 42)).toBe(42);
	});

	it('converts and rounds string', () => 
	{
		expect(INT_ANY('42.4', 99)).toBe(42);
	});
});

describe('INT_ANY() - Negative Inputs', () => 
{
	it('returns 0 when all null', () => 
	{
		expect(INT_ANY(null, null)).toBe(0);
	});

	it('returns 0 when no arguments', () => 
	{
		expect(INT_ANY()).toBe(0);
	});
});

describe('INT_ANY() - Edge Cases', () => 
{
	it('uses zero if first valid', () => 
	{
		expect(INT_ANY(null, 0, 999)).toBe(0);
	});

	it('rounds negative', () => 
	{
		expect(INT_ANY(-10.6, -20)).toBe(-11);
	});

	it('rounds -0.5 to 0 (Math.round behavior)', () => 
	{
		// Math.round(-0.5) is -0. We ensure it's numerically 0.
		expect(INT_ANY(-0.5)).toBeCloseTo(0);
	});
});
