import {describe, it, expect} from 'vitest';
import {clone} from '../src/index';

/**
 * clone() - Baseline Tests
 * Uses clone-deep library - test actual behavior
 */

describe('clone() - Primitives', () => 
{
	it('returns number unchanged', () => 
	{
		expect(clone(123)).toBe(123);
	});

	it('returns string unchanged', () => 
	{
		expect(clone('hello')).toBe('hello');
	});

	it('returns boolean unchanged', () => 
	{
		expect(clone(true)).toBe(true);
	});

	it('returns null unchanged', () => 
	{
		expect(clone(null)).toBe(null);
	});

	it('returns undefined unchanged', () => 
	{
		expect(clone(undefined)).toBe(undefined);
	});
});

describe('clone() - Objects', () => 
{
	it('creates independent copy of object', () => 
	{
		const original = {a: 1, b: 2};
		const cloned = clone(original);
		expect(cloned).toEqual(original);
		expect(cloned).not.toBe(original); // Different reference
	});

	it('mutations to clone dont affect original', () => 
	{
		const original = {a: 1};
		const cloned = clone(original);
		(cloned as any).a = 999;
		expect(original.a).toBe(1);
	});

	it('deeply clones nested objects', () => 
	{
		const original = {a: {b: {c: 1}}};
		const cloned = clone(original);
		(cloned.a.b as any).c = 999;
		expect(original.a.b.c).toBe(1);
	});

	it('clones empty object', () => 
	{
		const cloned = clone({});
		expect(cloned).toEqual({});
	});
});

describe('clone() - Arrays', () => 
{
	it('creates independent copy of array', () => 
	{
		const original = [1, 2, 3];
		const cloned = clone(original);
		expect(cloned).toEqual(original);
		expect(cloned).not.toBe(original);
	});

	it('deeply clones nested arrays', () => 
	{
		const original = [[1, 2], [3, 4]];
		const cloned = clone(original);
		cloned[0]![0] = 999;
		expect(original[0]![0]).toBe(1);
	});

	it('clones sparse arrays', () => 
	{
		const original = [1,,3];
		const cloned = clone(original);
		expect(cloned).toEqual(original);
	});

	it('clones empty array', () => 
	{
		const cloned = clone([]);
		expect(cloned).toEqual([]);
	});
});

describe('clone() - Special Objects', () => 
{
	it('clones Date', () => 
	{
		const original = new Date('2024-01-01');
		const cloned = clone(original);
		expect(cloned.getTime()).toBe(original.getTime());
		expect(cloned).not.toBe(original);
	});

	it('clones RegExp', () => 
	{
		const original = /abc/gi;
		const cloned = clone(original);
		expect(cloned.source).toBe(original.source);
		expect(cloned.flags).toBe(original.flags);
		expect(cloned).not.toBe(original);
	});

	it('clones Map', () => 
	{
		const original = new Map([['a', 1]]);
		const cloned = clone(original);
		expect(cloned.get('a')).toBe(1);
		expect(cloned).not.toBe(original);
	});

	it('clones Set', () => 
	{
		const original = new Set([1, 2]);
		const cloned = clone(original);
		expect(cloned.has(1)).toBe(true);
		expect(cloned).not.toBe(original);
	});
});

describe('clone() - Edge Cases', () => 
{
	it('handles circular references without throwing', () => 
	{
		const original: any = {a: 1};
		original.self = original;
		const cloned = clone(original);
		expect(cloned.a).toBe(1);
		expect(cloned.self).toBe(cloned);
		expect(cloned.self).not.toBe(original);
	});

	it('clones frozen object', () => 
	{
		const original = Object.freeze({a: 1});
		const cloned = clone(original);
		expect(cloned).toEqual({a: 1});
		// Note: Clone might not be frozen
	});

	it('clones sealed object', () => 
	{
		const original = Object.seal({a: 1});
		const cloned = clone(original);
		expect(cloned).toEqual({a: 1});
	});

	it('clones object with null prototype', () => 
	{
		const original = Object.create(null);
		original.a = 1;
		const cloned = clone(original);
		expect(cloned.a).toBe(1);
		expect(Object.getPrototypeOf(cloned)).toBe(null);
	});

	it('handles very large object', () => 
	{
		const original: any = {};
		for (let i = 0; i < 10000; i++) 
		{
			original[`key${i}`] = i;
		}
		const cloned = clone(original);
		expect(cloned.key5000).toBe(5000);
	});

	it('handles deeply nested object', () => 
	{
		let original: any = {value: 1};
		for (let i = 0; i < 100; i++) 
		{
			original = {nested: original};
		}
		const cloned = clone(original);
		expect(typeof cloned).toBe('object');
	});

	it('TypedArray clone does NOT share buffer (NEW BEHAVIOR)', () => 
	{
		const original = new Uint8Array([1, 2, 3]);
		const cloned = clone(original);
    
		cloned[0] = 123;
    
		expect(original[0]).toBe(1);
		expect(cloned[0]).toBe(123);
	});

	it('clones custom class instance', () => 
	{
		class Custom 
		{
			value = 42;
		}
		const original = new Custom();
		const cloned = clone(original);
		expect(cloned.value).toBe(42);
	});

	it('clones Map', () => 
	{
		const m = new Map([['a', 1]]);
		const cloned = clone(m);
		expect(cloned).not.toBe(m);
		expect(cloned.get('a')).toBe(1);
		cloned.set('a', 2);
		expect(m.get('a')).toBe(1);
	});

	it('clones Set', () => 
	{
		const s = new Set([1]);
		const cloned = clone(s);
		expect(cloned).not.toBe(s);
		expect(cloned.has(1)).toBe(true);
		cloned.add(2);
		expect(s.has(2)).toBe(false);
	});

	it('handles deep nesting', () => 
	{
		const deep = {a: {b: {c: {d: 1}}}};
		const cloned = clone(deep);
		expect(cloned.a.b.c.d).toBe(1);
		cloned.a.b.c.d = 2;
		expect(deep.a.b.c.d).toBe(1);
	});
});

