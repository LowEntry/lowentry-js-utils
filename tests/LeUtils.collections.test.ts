import {describe, it, expect} from 'vitest';
import {filter, map, mapToArray, getEmptySimplifiedCollection, sortKeys} from '../src/index';

/**
 * Collection transformation functions - Tests from old each.test.js
 */

describe('filter()', () => 
{
	it('filters array with default truthy predicate', () => 
	{
		const out = filter([0, 1, '', 'x', false, true]);
		expect(out).toEqual([1, 'x', true]);
	});

	it('filters object by custom predicate', () => 
	{
		const res = filter({a: 1, b: 2, c: 3}, (v: unknown) => (v as number) > 1);
		expect(res).toEqual({b: 2, c: 3});
	});

	it('filters Map and returns Map', () => 
	{
		const m = new Map([['a', 1], ['b', 2]]);
		const out: any = filter(m, (v: unknown) => (v as number) % 2 === 0);
		expect(out instanceof Map).toBe(true);
		expect(out.get('b')).toBe(2);
	});

	it('filters Map with truthy default', () => 
	{
		const m = new Map([['a', 0], ['b', 2]]);
		const res: any = filter(m);
		expect(res instanceof Map).toBe(true);
		expect([...res.entries()]).toEqual([['b', 2]]);
	});

	it('filters Set returns array', () => 
	{
		const s = new Set([1, 2, 3]);
		const res = filter(s, (v: unknown) => (v as number) % 2 === 1);
		expect(res).toEqual([1, 3]);
	});
});

describe('map()', () => 
{
	it('maps array elements', () => 
	{
		expect(map([1, 2], (n: unknown) => (n as number) * 2)).toEqual([2, 4]);
	});

	it('maps object values', () => 
	{
		expect(map({x: 1}, (v: unknown) => (v as number) + 1)).toEqual({x: 2});
	});

	it('maps typed array to regular array', () => 
	{
		const ta = new Uint8Array([1, 2]);
		expect(map(ta, (n: unknown) => (n as number) + 3)).toEqual([4, 5]);
	});

	it('returns Map clone when callback omitted', () => 
	{
		const m = new Map([['k', 5]]);
		const res: any = map(m);
		expect(res instanceof Map).toBe(true);
		expect(res.get('k')).toBe(5);
		expect(res).not.toBe(m);
	});
});

describe('mapToArray()', () => 
{
	it('maps Map to array', () => 
	{
		const m = new Map([['k', 2]]);
		expect(mapToArray(m, (v: unknown) => (v as number) * 3)).toEqual([6]);
	});

	it('maps object to array', () => 
	{
		expect(mapToArray({a: 1, b: 2}, (v: unknown) => (v as number) * 2)).toEqual([2, 4]);
	});

	it('maps array to array', () => 
	{
		expect(mapToArray([1, 2], (v: unknown) => (v as number) + 10)).toEqual([11, 12]);
	});
});

describe('getEmptySimplifiedCollection()', () => 
{
	it('creates empty array for array source', () => 
	{
		const [ok, collection, add] = getEmptySimplifiedCollection([5]);
		expect(ok).toBe(true);
		add(1, 0);
		add(2, 1);
		expect(collection).toEqual([1, 2]);
	});

	it('creates empty Map for Map source', () => 
	{
		const [ok, collection, add] = getEmptySimplifiedCollection(new Map());
		expect(ok).toBe(true);
		add('v', 'k');
		expect(collection instanceof Map).toBe(true);
		expect((collection as any).get('k')).toBe('v');
	});

	it('creates empty object for plain object source', () => 
	{
		const [ok, collection, add] = getEmptySimplifiedCollection({});
		expect(ok).toBe(true);
		add('val', 'key');
		expect(collection).toEqual({key: 'val'});
	});

	it('creates empty object for custom iterable (plain)', () => 
	{
		const iterable = {
			* [Symbol.iterator]() 
			{
				yield 1;
			},
		};
		const [ok, collection, add] = getEmptySimplifiedCollection(iterable);
		expect(ok).toBe(true);
		expect(Array.isArray(collection)).toBe(false);
		add(2, '0');
		expect(collection).toEqual({0: 2});
	});

	it('creates empty array for custom iterable (class)', () => 
	{
		class CustomIterable 
		{
			* [Symbol.iterator]() 
			{
				yield 1;
			}
		}
		const iterable = new CustomIterable();
		const [ok, collection, add] = getEmptySimplifiedCollection(iterable);
		expect(ok).toBe(true);
		expect(Array.isArray(collection)).toBe(true);
		add(2, 0);
		expect(collection).toEqual([2]);
	});

	it('creates empty object for function source', () => 
	{
		const fn = () => 
		{};
		const [ok, collection, add] = getEmptySimplifiedCollection(fn);
		expect(ok).toBe(true);
		add('v', 'k');
		expect(collection).toEqual({k: 'v'});
	});

	it('returns false for null', () => 
	{
		const [ok] = getEmptySimplifiedCollection(null);
		expect(ok).toBe(false);
	});

	it('returns false for undefined', () => 
	{
		const [ok] = getEmptySimplifiedCollection(undefined);
		expect(ok).toBe(false);
	});
});

describe('Collections - Validation', () => 
{
	it('filter() handles null callback (filters truthy)', () => 
	{
		const arr = [1, 2];
		// @ts-ignore
		expect(filter(arr, null as any)).toStrictEqual(arr);
		expect(filter([0, 1, false, 2], null as any)).toStrictEqual([1, 2]);
	});

	it('map() handles invalid callback', () => 
	{
		const arr = [1, 2];
		// @ts-ignore
		expect(() => map(arr, 'not a function')).toThrow(TypeError);
	});

	it('mapToArray() handles invalid callback', () => 
	{
		const arr = [1, 2];
		// @ts-ignore
		expect(() => mapToArray(arr, 123)).toThrow(TypeError);
	});

	it('sortKeys() handles invalid comparator', () => 
	{
		const obj = {a: 1};
		// @ts-ignore
		expect(() => sortKeys(obj, null)).toThrow(TypeError);
	});
});


