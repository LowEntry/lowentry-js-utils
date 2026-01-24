import {describe, it, expect} from 'vitest';
import {STRING} from '../src/index';

/**
 * STRING() - Baseline Tests
 * 
 * Old behavior: ISSET(value) ? ('' + value) : ''
 * - If value is not null/undefined: convert to string
 * - If value is null/undefined: return empty string
 */

describe('STRING() - Happy Path', () => 
{
	it('returns string unchanged', () => 
	{
		expect(STRING('hello')).toBe('hello');
	});

	it('converts number to string', () => 
	{
		expect(STRING(123)).toBe('123');
		expect(STRING(0)).toBe('0');
		expect(STRING(-456)).toBe('-456');
	});

	it('converts boolean to string', () => 
	{
		expect(STRING(true)).toBe('true');
		expect(STRING(false)).toBe('false');
	});

	it('converts object to string', () => 
	{
		expect(STRING({a: 1})).toBe('[object Object]');
	});

	it('converts array to string', () => 
	{
		expect(STRING([1, 2, 3])).toBe('1,2,3');
	});
});

describe('STRING() - Negative Inputs', () => 
{
	it('returns empty string for null', () => 
	{
		expect(STRING(null)).toBe('');
	});

	it('returns empty string for undefined', () => 
	{
		expect(STRING(undefined)).toBe('');
	});
});

describe('STRING() - Empty Values', () => 
{
	it('returns empty string unchanged', () => 
	{
		expect(STRING('')).toBe('');
	});

	it('converts empty array to string', () => 
	{
		expect(STRING([])).toBe('');
	});

	it('converts empty object to string', () => 
	{
		expect(STRING({})).toBe('[object Object]');
	});
});

describe('STRING() - Boundary Values', () => 
{
	it('converts NaN to string', () => 
	{
		expect(STRING(NaN)).toBe('NaN');
	});

	it('converts Infinity to string', () => 
	{
		expect(STRING(Infinity)).toBe('Infinity');
	});

	it('converts -Infinity to string', () => 
	{
		expect(STRING(-Infinity)).toBe('-Infinity');
	});

	it('converts -0 to string', () => 
	{
		expect(STRING(-0)).toBe('0');
	});

	it('converts Number.MAX_VALUE', () => 
	{
		const result = STRING(Number.MAX_VALUE);
		expect(typeof result).toBe('string');
		expect(result).toContain('e+'); // Scientific notation
	});

	it('converts Number.MIN_VALUE', () => 
	{
		const result = STRING(Number.MIN_VALUE);
		expect(typeof result).toBe('string');
	});
});

describe('STRING() - Edge Cases', () => 
{
	it('handles unicode characters', () => 
	{
		expect(STRING('你好')).toBe('你好');
		expect(STRING('مرحبا')).toBe('مرحبا');
	});

	it('handles emoji', () => 
	{
		expect(STRING('👋🌍')).toBe('👋🌍');
	});

	it('handles newlines', () => 
	{
		expect(STRING('hello\nworld')).toBe('hello\nworld');
	});

	it('handles tabs', () => 
	{
		expect(STRING('hello\tworld')).toBe('hello\tworld');
	});

	it('handles whitespace-only string', () => 
	{
		expect(STRING('   ')).toBe('   ');
	});

	it('handles very long string (100k chars)', () => 
	{
		const long = 'a'.repeat(100000);
		expect(STRING(long)).toBe(long);
	});

	it('returns description for Symbol', () => 
	{
		const sym = Symbol('test');
		expect(STRING(sym)).toBe('test');
	});

	it('converts BigInt to string', () => 
	{
		expect(STRING(BigInt(123))).toBe('123');
		expect(STRING(BigInt(999999999999999999n))).toBe('999999999999999999');
	});

	it('converts function to string', () => 
	{
		const fn = function test() 
		{
			return 42; 
		};
		const result = STRING(fn);
		expect(typeof result).toBe('string');
		expect(result).toContain('function');
	});

	it('converts arrow function to string', () => 
	{
		const fn = () => 42;
		const result = STRING(fn);
		expect(typeof result).toBe('string');
	});

	it('converts Date to string', () => 
	{
		const date = new Date('2024-01-01T00:00:00.000Z');
		const result = STRING(date);
		expect(typeof result).toBe('string');
		expect(result).toContain('2024');
	});

	it('converts RegExp to string', () => 
	{
		expect(STRING(/abc/gi)).toBe('/abc/gi');
	});

	it('converts Error to string', () => 
	{
		const err = new Error('test error');
		const result = STRING(err);
		expect(typeof result).toBe('string');
		expect(result).toContain('Error');
	});

	it('converts Map to string', () => 
	{
		const map = new Map([['a', 1]]);
		expect(STRING(map)).toBe('[object Map]');
	});

	it('converts Set to string', () => 
	{
		const set = new Set([1, 2]);
		expect(STRING(set)).toBe('[object Set]');
	});

	it('converts custom class instance', () => 
	{
		class Custom 
		{}
		const instance = new Custom();
		expect(STRING(instance)).toBe('[object Object]');
	});

	it('uses custom toString() method if present', () => 
	{
		const obj = {
			toString: () => 'custom string representation',
		};
		expect(STRING(obj)).toBe('custom string representation');
	});

	it('returns empty string for object with throwing toString()', () => 
	{
		const obj = {
			toString: () => 
			{
				throw new Error('toString throws'); 
			},
		};
		expect(STRING(obj)).toBe('');
	});

	it('converts frozen object', () => 
	{
		const frozen = Object.freeze({a: 1});
		expect(STRING(frozen)).toBe('[object Object]');
	});

	it('converts sealed object', () => 
	{
		const sealed = Object.seal({a: 1});
		expect(STRING(sealed)).toBe('[object Object]');
	});

	it('returns empty string for object with null prototype', () => 
	{
		const obj = Object.create(null);
		obj.a = 1;
		expect(STRING(obj)).toBe('');
	});

	it('converts TypedArray', () => 
	{
		const arr = new Uint8Array([1, 2, 3]);
		expect(STRING(arr)).toBe('1,2,3');
	});

	it('converts ArrayBuffer', () => 
	{
		const buffer = new ArrayBuffer(10);
		const result = STRING(buffer);
		expect(typeof result).toBe('string');
		expect(result).toContain('ArrayBuffer');
	});

	it('converts Promise', () => 
	{
		const promise = Promise.resolve(42);
		const result = STRING(promise);
		expect(typeof result).toBe('string');
		expect(result).toContain('Promise');
	});

	it('handles circular reference in object', () => 
	{
		const obj: any = {a: 1};
		obj.self = obj;
		// toString doesn't traverse, so this should be safe
		expect(STRING(obj)).toBe('[object Object]');
	});

	it('handles very large string', () => 
	{
		const huge = 'a'.repeat(2000000); // 2MB
		const result = STRING(huge);
		expect(result.length).toBe(2000000);
	});

	it('handles nested objects with toString', () => 
	{
		const obj = {
			toString: () => 'custom',
		};
		expect(STRING(obj)).toBe('custom');
	});
});

