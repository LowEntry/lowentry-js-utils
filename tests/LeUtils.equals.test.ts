import {describe, it, expect} from 'vitest';
import {equals} from '../src/index';

/**
 * equals() - Comprehensive Baseline Tests
 * Most complex function in the library - handles all JavaScript types
 */

describe('equals() - Primitives (Branch 1: a === b)', () => 
{
	it('returns true for identical numbers', () => 
	{
		expect(equals(5, 5)).toBe(true);
		expect(equals(0, 0)).toBe(true);
		expect(equals(-123.45, -123.45)).toBe(true);
	});

	it('returns false for different numbers', () => 
	{
		expect(equals(5, 6)).toBe(false);
	});

	it('returns true for identical strings', () => 
	{
		expect(equals('hello', 'hello')).toBe(true);
	});

	it('returns false for different strings', () => 
	{
		expect(equals('hello', 'world')).toBe(false);
	});

	it('returns true for identical booleans', () => 
	{
		expect(equals(true, true)).toBe(true);
		expect(equals(false, false)).toBe(true);
	});

	it('returns true for null === null', () => 
	{
		expect(equals(null, null)).toBe(true);
	});

	it('returns true for undefined === undefined', () => 
	{
		expect(equals(undefined, undefined)).toBe(true);
	});

	it('returns false for null vs undefined', () => 
	{
		expect(equals(null, undefined)).toBe(false);
	});
});

describe('equals() - Arrays (Branch 2b)', () => 
{
	it('returns true for identical arrays', () => 
	{
		expect(equals([1, 2, 3], [1, 2, 3])).toBe(true);
	});

	it('returns false for different length', () => 
	{
		expect(equals([1, 2], [1, 2, 3])).toBe(false);
	});

	it('returns false for different values', () => 
	{
		expect(equals([1, 2, 3], [1, 2, 4])).toBe(false);
	});

	it('returns true for empty arrays', () => 
	{
		expect(equals([], [])).toBe(true);
	});

	it('recursively compares nested arrays', () => 
	{
		expect(equals([[1, 2], [3, 4]], [[1, 2], [3, 4]])).toBe(true);
		expect(equals([[1, 2], [3, 4]], [[1, 2], [3, 5]])).toBe(false);
	});

	it('handles sparse arrays', () => 
	{
		expect(equals([1,,3], [1,,3])).toBe(true);
		expect(equals([1,,3], [1,undefined,3])).toBe(true);
	});

	it('returns false for array vs object', () => 
	{
		expect(equals([1, 2], {0: 1, 1: 2})).toBe(false);
	});
});

describe('equals() - Maps (Branch 2c)', () => 
{
	it('returns true for identical Maps', () => 
	{
		const map1 = new Map([['a', 1], ['b', 2]]);
		const map2 = new Map([['a', 1], ['b', 2]]);
		expect(equals(map1, map2)).toBe(true);
	});

	it('returns false for different sizes', () => 
	{
		const map1 = new Map([['a', 1]]);
		const map2 = new Map([['a', 1], ['b', 2]]);
		expect(equals(map1, map2)).toBe(false);
	});

	it('returns false for different keys', () => 
	{
		const map1 = new Map([['a', 1]]);
		const map2 = new Map([['b', 1]]);
		expect(equals(map1, map2)).toBe(false);
	});

	it('returns false for different values', () => 
	{
		const map1 = new Map([['a', 1]]);
		const map2 = new Map([['a', 2]]);
		expect(equals(map1, map2)).toBe(false);
	});

	it('returns true for empty Maps', () => 
	{
		expect(equals(new Map(), new Map())).toBe(true);
	});

	it('recursively compares Map values', () => 
	{
		const map1 = new Map([['key', {nested: [1, 2]}]]);
		const map2 = new Map([['key', {nested: [1, 2]}]]);
		expect(equals(map1, map2)).toBe(true);
	});
});

describe('equals() - Sets (Branch 2d)', () => 
{
	it('returns true for identical Sets', () => 
	{
		const set1 = new Set([1, 2, 3]);
		const set2 = new Set([1, 2, 3]);
		expect(equals(set1, set2)).toBe(true);
	});

	it('returns false for different sizes', () => 
	{
		const set1 = new Set([1, 2]);
		const set2 = new Set([1, 2, 3]);
		expect(equals(set1, set2)).toBe(false);
	});

	it('returns false for different values', () => 
	{
		const set1 = new Set([1, 2, 3]);
		const set2 = new Set([1, 2, 4]);
		expect(equals(set1, set2)).toBe(false);
	});

	it('returns true for empty Sets', () => 
	{
		expect(equals(new Set(), new Set())).toBe(true);
	});
});

describe('equals() - TypedArrays (Branch 2e)', () => 
{
	it('returns true for identical Uint8Arrays', () => 
	{
		const arr1 = new Uint8Array([1, 2, 3]);
		const arr2 = new Uint8Array([1, 2, 3]);
		expect(equals(arr1, arr2)).toBe(true);
	});

	it('returns false for different Uint8Arrays', () => 
	{
		const arr1 = new Uint8Array([1, 2, 3]);
		const arr2 = new Uint8Array([1, 2, 4]);
		expect(equals(arr1, arr2)).toBe(false);
	});

	it('handles different TypedArray types', () => 
	{
		const arr1 = new Uint8Array([1, 2]);
		const arr2 = new Int8Array([1, 2]);
		expect(equals(arr1, arr2)).toBe(false); // Different constructors
	});

	it('returns true for empty TypedArrays', () => 
	{
		expect(equals(new Uint8Array(), new Uint8Array())).toBe(true);
	});
});

describe('equals() - RegExp (Branch 2f)', () => 
{
	it('returns true for identical RegExp', () => 
	{
		expect(equals(/abc/gi, /abc/gi)).toBe(true);
	});

	it('returns false for different pattern', () => 
	{
		expect(equals(/abc/, /def/)).toBe(false);
	});

	it('returns false for different flags', () => 
	{
		expect(equals(/abc/i, /abc/gi)).toBe(false);
	});
});

describe('equals() - Dates (Branch 2g: valueOf)', () => 
{
	it('returns true for same timestamps', () => 
	{
		const date1 = new Date('2024-01-01');
		const date2 = new Date('2024-01-01');
		expect(equals(date1, date2)).toBe(true);
	});

	it('returns false for different timestamps', () => 
	{
		const date1 = new Date('2024-01-01');
		const date2 = new Date('2024-01-02');
		expect(equals(date1, date2)).toBe(false);
	});
});

describe('equals() - Objects (Branch 2j)', () => 
{
	it('returns true for identical objects', () => 
	{
		expect(equals({a: 1, b: 2}, {a: 1, b: 2})).toBe(true);
	});

	it('returns false for different key count', () => 
	{
		expect(equals({a: 1}, {a: 1, b: 2})).toBe(false);
	});

	it('returns false for different keys', () => 
	{
		expect(equals({a: 1}, {b: 1})).toBe(false);
	});

	it('returns false for different values', () => 
	{
		expect(equals({a: 1}, {a: 2})).toBe(false);
	});

	it('returns true for empty objects', () => 
	{
		expect(equals({}, {})).toBe(true);
	});

	it('recursively compares nested objects', () => 
	{
		expect(equals({a: {b: {c: 1}}}, {a: {b: {c: 1}}})).toBe(true);
		expect(equals({a: {b: {c: 1}}}, {a: {b: {c: 2}}})).toBe(false);
	});

	it('returns true for different key order', () => 
	{
		expect(equals({a: 1, b: 2}, {b: 2, a: 1})).toBe(true);
	});
});

describe('equals() - React Elements (Branch 2k: _owner special case)', () => 
{
	it('ignores _owner property', () => 
	{
		const elem1 = {$$typeof: Symbol.for('react.element'), _owner: {}, props: {a: 1}};
		const elem2 = {$$typeof: Symbol.for('react.element'), _owner: {different: true}, props: {a: 1}};
		expect(equals(elem1, elem2)).toBe(true);
	});

	it('compares other properties normally', () => 
	{
		const elem1 = {$$typeof: Symbol.for('react.element'), _owner: {}, props: {a: 1}};
		const elem2 = {$$typeof: Symbol.for('react.element'), _owner: {}, props: {a: 2}};
		expect(equals(elem1, elem2)).toBe(false);
	});
});

describe('equals() - NaN Special Case (Branch 3)', () => 
{
	it('returns true for NaN === NaN', () => 
	{
		expect(equals(NaN, NaN)).toBe(true);
	});

	it('returns false for NaN vs number', () => 
	{
		expect(equals(NaN, 5)).toBe(false);
	});
});

describe('equals() - Custom Classes (Branch 2i)', () => 
{
	it('does NOT use custom equals() for plain objects', () => 
	{
		// Plain objects don't trigger custom equals branch
		// (branch requires custom constructor !== Object)
		const obj1 = {
			value: 1,
			equals: (other: any) => other.value === 1,
		};
		const obj2 = {value: 1, equals: () => false};
		// Old behavior: Compares as plain objects, includes equals property
		expect(equals(obj1, obj2)).toBe(false);
	});

	it('uses custom equals() for actual custom classes', () => 
	{
		class Custom 
		{
			value: number;
			constructor(v: number) 
			{
				this.value = v; 
			}
			equals(other: any) 
			{
				return other.value === this.value; 
			}
		}
		const obj1 = new Custom(1);
		const obj2 = new Custom(1);
		// Custom class with .equals() method
		expect(equals(obj1, obj2)).toBe(true);
	});

	it('returns true for custom class without equals() if fields match', () => 
	{
		class Custom 
		{
			value = 1; 
		}
		const obj1 = new Custom();
		const obj2 = new Custom();
		expect(equals(obj1, obj2)).toBe(true);
	});
});

describe('equals() - Edge Cases', () => 
{
	it('handles circular references without throwing', () => 
	{
		const obj1: any = {a: 1};
		obj1.self = obj1;
		const obj2: any = {a: 1};
		obj2.self = obj2;
		expect(equals(obj1, obj2)).toBe(true);
	});

	it('handles object with throwing toString() safely', () => 
	{
		const obj1 = {
			toString: () => 
			{
				throw new Error('toString throws'); 
			},
		};
		const obj2 = {
			toString: () => 
			{
				throw new Error('toString throws'); 
			},
		};
		expect(equals(obj1, obj2)).toBe(false); // Should not throw
	});

	it('handles frozen objects', () => 
	{
		const obj1 = Object.freeze({a: 1});
		const obj2 = {a: 1};
		expect(equals(obj1, obj2)).toBe(true);
	});

	it('handles sealed objects', () => 
	{
		const obj1 = Object.seal({a: 1});
		const obj2 = {a: 1};
		expect(equals(obj1, obj2)).toBe(true);
	});

	it('handles very large objects', () => 
	{
		const obj1: any = {};
		const obj2: any = {};
		for (let i = 0; i < 1000; i++) 
		{
			obj1[`key${i}`] = i;
			obj2[`key${i}`] = i;
		}
		expect(equals(obj1, obj2)).toBe(true);
	});

	it('handles deeply nested objects', () => 
	{
		let obj1: any = {value: 1};
		let obj2: any = {value: 1};
		for (let i = 0; i < 100; i++) 
		{
			obj1 = {nested: obj1};
			obj2 = {nested: obj2};
		}
		expect(equals(obj1, obj2)).toBe(true);
	});

	it('handles different constructor', () => 
	{
		expect(equals([], {})).toBe(false);
		expect(equals(new Date(), {})).toBe(false);
	});

	it('handles Infinity vs -Infinity', () => 
	{
		expect(equals(Infinity, Infinity)).toBe(true);
		expect(equals(Infinity, -Infinity)).toBe(false);
	});

	it('handles -0 vs 0', () => 
	{
		expect(equals(-0, 0)).toBe(true); // -0 === 0 is true
	});

	it('handles inherited properties (should ignore them)', () => 
	{
		const proto = {a: 1};
		const a = Object.create(proto);
		a.b = 2;
		const b = {b: 2};
		expect(equals(a, b)).toBe(true);
	});

	it('handles Maps with different types of keys', () => 
	{
		const m1 = new Map();
		m1.set(1, 'a');
		const m2 = new Map();
		m2.set('1', 'a');
		expect(equals(m1, m2)).toBe(false);
	});

	it('handles Sets with different types of values', () => 
	{
		const s1 = new Set([1]);
		const s2 = new Set(['1']);
		expect(equals(s1, s2)).toBe(false);
	});

	it('handles throwing getters', () => 
	{
		const a = {get x() 
		{
			throw new Error('getter error'); 
		}};
		const b = {x: 1};
		expect(() => equals(a, b)).toThrow('getter error');
	});

	it('handles objects with null prototype', () => 
	{
		const a = Object.create(null);
		a.x = 1;
		const b = Object.create(null);
		b.x = 1;
		expect(equals(a, b)).toBe(true);
	});
});
