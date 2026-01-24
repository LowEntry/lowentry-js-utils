import {describe, it, expect} from 'vitest';
import {FLOAT_LAX, INT_LAX, FLOAT_LAX_ANY, INT_LAX_ANY} from '../src/LeTypes';

describe('FLOAT_LAX() - Permissive Parsing', () => 
{
	it('parses "123abc" as 123', () => 
	{
		expect(FLOAT_LAX('123abc')).toBe(123);
	});

	it('parses "price: $45.50" as 45.50', () => 
	{
		expect(FLOAT_LAX('price: $45.50')).toBe(45.5);
	});

	it('parses "42px" as 42', () => 
	{
		expect(FLOAT_LAX('42px')).toBe(42);
	});

	it('returns same as FLOAT for pure numbers', () => 
	{
		expect(FLOAT_LAX(123.45)).toBe(123.45);
	});

	it('returns same as FLOAT for numeric strings', () => 
	{
		expect(FLOAT_LAX('123.45')).toBe(123.45);
	});

	it('keeps digits', () => 
	{
		expect(FLOAT_LAX('123')).toBe(123);
	});

	it('keeps decimal point', () => 
	{
		expect(FLOAT_LAX('.45')).toBe(0.45);
	});

	it('keeps negative sign', () => 
	{
		expect(FLOAT_LAX('-45')).toBe(-45);
	});

	it('handles multiple decimals (parseFloat stops at second)', () => 
	{
		expect(FLOAT_LAX('1.2.3')).toBe(1.2);
	});
});

describe('FLOAT_LAX() - Negative Inputs', () => 
{
	it('returns 0 for no numbers', () => 
	{
		expect(FLOAT_LAX('abc')).toBe(0);
	});

	it('returns 0 for only symbols', () => 
	{
		expect(FLOAT_LAX('$#@')).toBe(0);
	});

	it('returns 0 for null', () => 
	{
		expect(FLOAT_LAX(null)).toBe(0);
	});

	it('returns 0 for undefined', () => 
	{
		expect(FLOAT_LAX(undefined)).toBe(0);
	});
});

describe('INT_LAX() - Permissive Parsing', () => 
{
	it('parses and rounds "123.7abc"', () => 
	{
		expect(INT_LAX('123.7abc')).toBe(124);
	});

	it('parses and rounds "45.3px"', () => 
	{
		expect(INT_LAX('45.3px')).toBe(45);
	});

	it('handles "$99.50"', () => 
	{
		expect(INT_LAX('$99.50')).toBe(100);
	});
});

describe('FLOAT_LAX_ANY() - First Valid LAX Parse', () => 
{
	it('skips null, returns first parseable', () => 
	{
		expect(FLOAT_LAX_ANY(null, 'price: $45.50')).toBe(45.5);
	});

	it('skips unparseable strings', () => 
	{
		// Legacy: FLOAT_LAX_ANY skips NaN results, so it returns 456
		expect(FLOAT_LAX_ANY('xyz', '456test')).toBe(456);
	});

	it('returns 0 when all fail', () => 
	{
		expect(FLOAT_LAX_ANY('abc', 'def')).toBe(0);
	});
});

describe('INT_LAX_ANY() - First Valid LAX Parse', () => 
{
	it('skips null, returns first parseable int', () => 
	{
		expect(INT_LAX_ANY(null, 'price: $45.50')).toBe(46);
	});

	it('returns 0 when all fail', () => 
	{
		expect(INT_LAX_ANY('abc', 'def')).toBe(0);
	});
});

describe('FLOAT_LAX() - Edge Cases', () => 
{
	it('FLOAT_LAX handles very long string with number', () => 
	{
		expect(FLOAT_LAX('a'.repeat(1000) + '123')).toBe(123);
	});

	it('FLOAT_LAX handles leading zeros', () => 
	{
		expect(FLOAT_LAX('000123.45')).toBe(123.45);
	});

	it('FLOAT_LAX strips "e" from scientific notation', () => 
	{
		// Ported bug: regex /[^0-9.\-]/g removes 'e'
		expect(FLOAT_LAX('1.5e10')).toBe(1.51);
	});
});
