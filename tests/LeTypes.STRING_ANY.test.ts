import {describe, it, expect} from 'vitest';
import {STRING_ANY} from '../src/LeTypes';

describe('STRING_ANY() - Happy Path', () => 
{
	it('returns first value as string', () => 
	{
		expect(STRING_ANY('first', 'second')).toBe('first');
	});

	it('skips null, returns first set value', () => 
	{
		expect(STRING_ANY(null, 'second')).toBe('second');
	});

	it('skips undefined, returns first set value', () => 
	{
		expect(STRING_ANY(undefined, 'second')).toBe('second');
	});

	it('skips multiple nullish, returns first set value', () => 
	{
		expect(STRING_ANY(null, undefined, null, 'third')).toBe('third');
	});

	it('converts first number to string', () => 
	{
		expect(STRING_ANY(123, 'second')).toBe('123');
	});

	it('uses first non-nullish even if empty string', () => 
	{
		// Legacy behavior: returns first non-nullish
		expect(STRING_ANY(null, '', 'second')).toBe('');
	});

	it('uses first non-nullish even if zero', () => 
	{
		expect(STRING_ANY(null, 0, 'second')).toBe('0');
	});

	it('uses first non-nullish even if false', () => 
	{
		expect(STRING_ANY(null, false, 'second')).toBe('false');
	});
});

describe('STRING_ANY() - Negative Inputs', () => 
{
	it('returns empty string when all null', () => 
	{
		expect(STRING_ANY(null, null)).toBe('');
	});

	it('returns empty string when all undefined', () => 
	{
		expect(STRING_ANY(undefined, undefined)).toBe('');
	});

	it('returns empty string when no arguments', () => 
	{
		expect(STRING_ANY()).toBe('');
	});

	it('returns empty string for mixed null/undefined', () => 
	{
		expect(STRING_ANY(null, undefined)).toBe('');
	});
});

describe('STRING_ANY() - Edge Cases', () => 
{
	it('returns first value even if later values are "better"', () => 
	{
		expect(STRING_ANY('a', 'better string')).toBe('a');
	});

	it('handles many arguments', () => 
	{
		expect(STRING_ANY(null, null, null, null, null, 'finally')).toBe('finally');
	});

	it('converts object if first non-nullish', () => 
	{
		expect(STRING_ANY({a: 1})).toBe('[object Object]');
	});

	it('converts array if first non-nullish', () => 
	{
		expect(STRING_ANY([1, 2])).toBe('1,2');
	});
});
