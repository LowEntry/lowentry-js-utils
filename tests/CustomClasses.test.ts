import {describe, it, expect} from 'vitest';
import {equals, clone} from '../src/LeUtils';

class Custom 
{
	public value: number;
	public metadata: {id: string};
	
	constructor(value: number, id: string)
	{
		this.value = value;
		this.metadata = {id};
	}
}

class Derived extends Custom 
{
	public extra: boolean;
	
	constructor(value: number, id: string, extra: boolean)
	{
		super(value, id);
		this.extra = extra;
	}
}

describe('Custom Classes - equals and clone', () =>
{
	it('equals() correctly compares custom class instances', () =>
	{
		const obj1 = new Custom(10, 'a');
		const obj2 = new Custom(10, 'a');
		const obj3 = new Custom(10, 'b');
		const obj4 = new Custom(20, 'a');

		expect(equals(obj1, obj2)).toBe(true);
		expect(equals(obj1, obj3)).toBe(false);
		expect(equals(obj1, obj4)).toBe(false);
	});

	it('equals() returns false for different class types with same properties', () =>
	{
		class Other 
		{
			public value: number;
			public metadata: {id: string};
			constructor(value: number, id: string)
			{
				this.value = value;
				this.metadata = {id};
			}
		}

		const obj1 = new Custom(10, 'a');
		const obj2 = new Other(10, 'a');

		expect(equals(obj1, obj2)).toBe(false);
	});

	it('equals() correctly handles derived classes', () =>
	{
		const obj1 = new Derived(10, 'a', true);
		const obj2 = new Derived(10, 'a', true);
		const obj3 = new Derived(10, 'a', false);

		expect(equals(obj1, obj2)).toBe(true);
		expect(equals(obj1, obj3)).toBe(false);
	});

	it('clone() correctly clones custom class instances', () =>
	{
		const original = new Custom(10, 'a');
		const cloned = clone(original);

		expect(cloned).toBeInstanceOf(Custom);
		expect(cloned).not.toBe(original);
		expect(cloned.value).toBe(10);
		expect(cloned.metadata).not.toBe(original.metadata);
		expect(cloned.metadata.id).toBe('a');
		expect(equals(original, cloned)).toBe(true);
	});

	it('clone() correctly clones derived class instances', () =>
	{
		const original = new Derived(10, 'a', true);
		const cloned = clone(original);

		expect(cloned).toBeInstanceOf(Derived);
		expect(cloned).toBeInstanceOf(Custom);
		expect(cloned).not.toBe(original);
		expect(cloned.extra).toBe(true);
		expect(equals(original, cloned)).toBe(true);
	});

	it('clone() handles circular references in custom classes', () =>
	{
		class Node 
		{
			public next: Node | null = null;
			public value: number;
			constructor(v: number) 
			{
				this.value = v; 
			}
		}

		const n1 = new Node(1);
		const n2 = new Node(2);
		n1.next = n2;
		n2.next = n1;

		const cloned = clone(n1);
		expect(cloned.value).toBe(1);
		expect(cloned.next!.value).toBe(2);
		expect(cloned.next!.next).toBe(cloned);
		expect(cloned).not.toBe(n1);
		expect(cloned.next).not.toBe(n2);
	});

	it('clone() and equals() handle built-ins (Date, RegExp)', () =>
	{
		const original = {
			date: new Date('2024-01-01T12:00:00Z'),
			regex: /abc/gi,
		};
		const cloned = clone(original);

		expect(cloned.date).toBeInstanceOf(Date);
		expect(cloned.date.getTime()).toBe(original.date.getTime());
		expect(cloned.date).not.toBe(original.date);

		expect(cloned.regex).toBeInstanceOf(RegExp);
		expect(cloned.regex.source).toBe('abc');
		expect(cloned.regex.flags).toBe('gi');
		expect(cloned.regex).not.toBe(original.regex);

		expect(equals(original, cloned)).toBe(true);
	});

	it('clone() and equals() handle Map and Set', () =>
	{
		const original = {
			map: new Map([['key', {val: 1}]]),
			set: new Set([{val: 2}]),
		};
		const cloned = clone(original);

		expect(cloned.map.get('key')).not.toBe(original.map.get('key')); // Deep cloned value
		expect(cloned.map.get('key')!.val).toBe(1);

		const originalSetVal = Array.from(original.set.values())[0]!;
		const clonedSetVal = Array.from(cloned.set.values())[0]!;
		expect(clonedSetVal).not.toBe(originalSetVal); // Deep cloned value
		expect(clonedSetVal.val).toBe(2);

		expect(equals(original, cloned)).toBe(true);
	});

	it('clone() handles classes with "weird" constructors (private/protected logic)', () =>
	{
		class Secret 
		{
			private _internal: number;
			constructor(val: number)
			{
				if(val < 0)
				{
					throw new Error('No negatives allowed in constructor');
				}
				this._internal = val;
			}
			get internal(): number 
			{
				return this._internal; 
			}
		}

		const original = new Secret(100);
		// Note: clone() uses Object.create(proto) + property copying,
		// so it BYPASSES the constructor call. This is usually safer
		// for data objects as it doesn't need to know constructor arguments.
		const cloned = clone(original);

		expect(cloned).toBeInstanceOf(Secret);
		expect(cloned.internal).toBe(100);
		expect(equals(original, cloned)).toBe(true);
	});
});
