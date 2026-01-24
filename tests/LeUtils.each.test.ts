import {describe, it, expect} from 'vitest';
import {each, supportsEach, eachIterator} from '../src/index';

/**
 * each() family - Baseline Tests from old each.test.js + comprehensive additions
 */

describe('each() - Arrays', () => 
{
	it('iterates array in order', () => 
	{
		const out: number[] = [];
		each([1, 2, 3], (v: unknown) => 
		{
			out.push(v as number);
		});
		expect(out).toEqual([1, 2, 3]);
	});

	it('provides value and index', () => 
	{
		const results: any[] = [];
		each([10, 20], (v, i) => 
		{
			results.push([v, i]);
		});
		expect(results).toEqual([[10, 0], [20, 1]]);
	});

	it('breaks on return false', () => 
	{
		const out: number[] = [];
		each([1, 2, 3], (v: unknown) => 
		{
			out.push(v as number);
			if((v as number) === 2) 
			{
				return false;
			}
		});
		expect(out).toEqual([1, 2]);
	});

	it('returns elements unchanged', () => 
	{
		const arr = [1, 2, 3];
		const result = each(arr, () => 
		{});
		expect(result).toBe(arr);
	});
});

describe('each() - Objects', () => 
{
	it('iterates object properties', () => 
	{
		const out: any[] = [];
		each({a: 1, b: 2}, (v, k) => 
		{
			out.push([k, v]);
		});
		expect(out).toContainEqual(['a', 1]);
		expect(out).toContainEqual(['b', 2]);
	});

	it('skips prototype properties', () => 
	{
		const proto = {z: 9};
		const o = Object.create(proto);
		o.a = 1;
		o.b = 2;
		const seen: any[] = [];
		each(o, (v) => 
		{
			seen.push(v);
		});
		expect(seen).toEqual([1, 2]); // z not included
	});
});

describe('each() - Maps', () => 
{
	it('iterates Map entries', () => 
	{
		const m = new Map([['a', 1], ['b', 2]]);
		const seen: any[] = [];
		each(m, (v, k) => 
		{
			seen.push([k, v]);
		});
		expect(seen).toEqual([['a', 1], ['b', 2]]);
	});

	it('handles empty Map', () => 
	{
		let called = false;
		each(new Map(), () => 
		{
			called = true; 
		});
		expect(called).toBe(false);
	});
});

describe('each() - Sets', () => 
{
	it('iterates Set values', () => 
	{
		const s = new Set([10, 20]);
		const seen: any[] = [];
		each(s, (v, k) => 
		{
			seen.push([k, v]);
		});
		expect(seen).toEqual([[10, 10], [20, 20]]); // key === value for Sets
	});
});

describe('each() - TypedArrays', () => 
{
	it('iterates TypedArray', () => 
	{
		const ta = new Uint16Array([9, 8]);
		const out: any[] = [];
		each(ta, (v, i) => 
		{
			out.push([i, v]);
		});
		expect(out).toEqual([[0, 9], [1, 8]]);
	});
});

describe('each() - Custom Iterables', () => 
{
	it('iterates object with forEach method (plain object)', () => 
	{
		const obj = {
			forEach: (cb: any) => 
			{
				[1, 2].forEach(cb);
			},
		};
		const seen: any[] = [];
		each(obj, (_v, k) => 
		{
			seen.push(k);
		});
		// Iterates object keys, not forEach result
		expect(seen).toEqual(['forEach']);
	});

	it('iterates custom class with forEach method', () => 
	{
		class ForEachObject 
		{
			forEach(cb: any) 
			{
				[1, 2].forEach(cb);
			}
		}
		const obj = new ForEachObject();
		const seen: any[] = [];
		each(obj, (v) => 
		{
			seen.push(v);
		});
		expect(seen).toEqual([1, 2]);
	});

	it('breaks in custom forEach', () => 
	{
		class ForEachObject 
		{
			forEach(cb: any) 
			{
				[1, 2].forEach(cb);
			}
		}
		const obj = new ForEachObject();
		const seen: any[] = [];
		each(obj, (v) => 
		{
			seen.push(v);
			if (v === 1) 
			{
				return false;
			}
		});
		expect(seen).toEqual([1]);
	});
});

describe('each() - Null/Undefined', () => 
{
	it('handles null silently', () => 
	{
		let called = false;
		each(null, () => 
		{
			called = true; 
		});
		expect(called).toBe(false);
	});

	it('handles undefined silently', () => 
	{
		let called = false;
		each(undefined, () => 
		{
			called = true; 
		});
		expect(called).toBe(false);
	});
});

describe('each() - Callback Edge Cases', () => 
{
	it('logs expected error when callback throws', () => 
	{
		const thrower = () => 
		{
			throw new Error('callback error'); 
		};
		// ⏳ Expected: callback error
		expect(() => each([1, 2], thrower)).toThrow('callback error');
	});

	it('handles callback not returning false explicitly', () => 
	{
		const out: number[] = [];
		each([1, 2, 3], (v: unknown) => 
		{
			out.push(v as number);
			return undefined; // Doesn't break
		});
		expect(out).toEqual([1, 2, 3]);
	});
});

describe('supportsEach()', () => 
{
	it('returns true for arrays', () => 
	{
		expect(supportsEach([1])).toBe(true);
	});

	it('returns true for Maps', () => 
	{
		expect(supportsEach(new Map())).toBe(true);
	});

	it('returns true for Sets', () => 
	{
		expect(supportsEach(new Set())).toBe(true);
	});

	it('returns true for objects', () => 
	{
		expect(supportsEach({})).toBe(true);
	});

	it('returns false for null', () => 
	{
		expect(supportsEach(null)).toBe(false);
	});

	it('returns false for undefined', () => 
	{
		expect(supportsEach(undefined)).toBe(false);
	});

	it('returns false for strings', () => 
	{
		expect(supportsEach('xyz')).toBe(false);
	});

	it('returns false for numbers', () => 
	{
		expect(supportsEach(5)).toBe(false);
		expect(supportsEach(5.55)).toBe(false);
	});

	it('returns false for booleans', () => 
	{
		expect(supportsEach(true)).toBe(false);
	});

	it('returns true for object with forEach', () => 
	{
		const obj = {
			forEach: () => 
			{},
		};
		expect(supportsEach(obj)).toBe(true);
	});

	it('returns true for functions', () => 
	{
		const fn = () => 
		{};
		expect(supportsEach(fn)).toBe(true);
	});

	it('returns true for TypedArrays', () => 
	{
		expect(supportsEach(new Int8Array(2))).toBe(true);
	});
});

describe('eachIterator()', () => 
{
	it('yields [value, key] for Map in order', () => 
	{
		const m = new Map([['a', 1], ['b', 2]]);
		const out = [...eachIterator(m)];
		expect(out).toEqual([[1, 'a'], [2, 'b']]);
	});

	it('yields [value, index] for arrays', () => 
	{
		const out = [...eachIterator([10, 20])];
		expect(out).toEqual([[10, 0], [20, 1]]);
	});

	it('yields nothing for null', () => 
	{
		const out = [...eachIterator(null)];
		expect(out).toEqual([]);
	});

	it('yields nothing for undefined', () => 
	{
		const out = [...eachIterator(undefined)];
		expect(out).toEqual([]);
	});

	it('handles iterable with custom iterator', () => 
	{
		const customIterable = {
			*[Symbol.iterator]() 
			{
				yield 1;
				yield 2;
			},
		};
		const out = [...eachIterator(customIterable)];
		expect(out).toEqual([]);
	});

	it('handles object with forEach', () => 
	{
		const objWithForEach = {
			forEach: (cb: any) => 
			{
				cb('a', 'x');
				cb('b', 'y');
			},
		};
		const out = [...eachIterator(objWithForEach)];
		expect(out).toEqual([[objWithForEach.forEach, 'forEach']]);
	});
});

describe('each() - Validation', () => 
{
	it('does not crash if callback is not a function', () => 
	{
		const arr = [1, 2];
		// @ts-ignore
		expect(() => each(arr, null)).toThrow(TypeError);
		// @ts-ignore
		expect(() => each(arr, undefined)).toThrow(TypeError);
		// @ts-ignore
		expect(() => each(arr, 'not a function')).toThrow(TypeError);
		// @ts-ignore
		expect(() => each(arr, 123)).toThrow(TypeError);
	});
});


