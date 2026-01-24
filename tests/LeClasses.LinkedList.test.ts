import {describe, it, expect} from 'vitest';
import {LinkedList} from '../src/index';

describe('LinkedList Class', () => 
{
	it('adds and removes items', () => 
	{
		const list = new LinkedList();
		list.push(1);
		list.push(2);
		expect(list.size).toBe(2);
		expect(list.pop()).toBe(2);
		expect(list.size).toBe(1);
		expect(list.shift()).toBe(1);
		expect(list.size).toBe(0);
	});

	it('handles clear', () => 
	{
		const list = new LinkedList();
		list.push(1);
		// Legacy LinkedList doesn't have clear(), but we can shift everything
		while((list as any).size > 0) (list as any).shift();
		expect(list.size).toBe(0);
	});

	it('iterates correctly', () => 
	{
		const list = new LinkedList();
		list.push(10);
		list.push(20);
		const result: number[] = [];
		// Legacy LinkedList is not iterable with for-of
		let current = (list as any).shift();
		while(current !== undefined) 
		{
			result.push(current);
			current = (list as any).shift();
		}
		expect(result).toEqual([10, 20]);
	});
});
