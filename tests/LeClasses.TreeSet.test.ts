import {describe, it, expect} from 'vitest';
import {TreeSet} from '../src/index';

describe('TreeSet Class', () => 
{
	it('keeps items sorted using default comparator', () => 
	{
		const set = new TreeSet([3, 1, 2]);
		expect(set.getElements()).toEqual([1, 2, 3]);
	});

	it('handles custom comparator', () => 
	{
		const reverseComparator = (a: number, b: number) => b - a;
		const set = new TreeSet([1, 3, 2], reverseComparator);
		expect(set.getElements()).toEqual([3, 2, 1]);
	});

	it('does not allow duplicates', () => 
	{
		const set = new TreeSet();
		set.add(1);
		set.add(1);
		expect(set.size()).toBe(1);
	});

	it('can remove items', () => 
	{
		const set = new TreeSet();
		set.add(1);
		set.add(2);
		// Legacy TreeSet doesn't have remove(), only pollFirst/pollLast
		set.pollFirst();
		expect(set.getElements()).toEqual([2]);
	});
});
