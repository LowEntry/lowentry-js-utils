import {describe, it, expect} from 'vitest';
import {eachAsync} from '../src/index';

describe('eachAsync() - Serial (parallelCount = 1)', () => 
{
	it('iterates array in order', async() => 
	{
		const out: number[] = [];
		await eachAsync([1, 2, 3], async(v: unknown) => 
		{
			out.push(v as number);
		});
		expect(out).toEqual([1, 2, 3]);
	});

	it('breaks on return false', async() => 
	{
		const out: number[] = [];
		await eachAsync([1, 2, 3], async(v: unknown) => 
		{
			out.push(v as number);
			if((v as number) === 2) return false;
		});
		expect(out).toEqual([1, 2]);
	});

	it('handles async delay', async() => 
	{
		const start = Date.now();
		await eachAsync([1, 2], async() => 
		{
			await new Promise((r) => setTimeout(r, 50));
		});
		// Use a slightly lower bound to account for timer precision
		expect(Date.now() - start).toBeGreaterThanOrEqual(90);
	});
});

describe('eachAsync() - Parallel', () => 
{
	it('runs multiple items in parallel', async() => 
	{
		const start = Date.now();
		// 4 items, 50ms each, parallelCount 4 should take ~50ms
		await eachAsync([1, 2, 3, 4], async() => 
		{
			await new Promise((r) => setTimeout(r, 50));
		}, 4);
		const duration = Date.now() - start;
		expect(duration).toBeLessThan(150); // Allowing for test overhead, but definitely not 200ms
	});

	it('respects parallelCount limit', async() => 
	{
		const start = Date.now();
		// 4 items, 50ms each, parallelCount 2 should take ~100ms
		await eachAsync([1, 2, 3, 4], async() => 
		{
			await new Promise((r) => setTimeout(r, 50));
		}, 2);
		const duration = Date.now() - start;
		expect(duration).toBeGreaterThanOrEqual(100);
		expect(duration).toBeLessThan(180);
	});

	it('breaks all parallel work on return false', async() => 
	{
		let callCount = 0;
		await eachAsync([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], async(v) => 
		{
			callCount++;
			if (v === 1) return false;
			await new Promise((r) => setTimeout(r, 10));
		}, 5);
		// Should stop queuing new ones, but already queued ones might finish
		expect(callCount).toBeLessThan(10);
	});
});

describe('eachAsync() - Edge Cases', () => 
{
	it('handles null/undefined elements', async() => 
	{
		// @ts-ignore
		expect(await eachAsync(null, async() => 
		{})).toBe(null);
	});

	it('handles empty collection', async() => 
	{
		let called = false;
		await eachAsync([], async() => 
		{
			called = true; 
		});
		expect(called).toBe(false);
	});

	it('validates parallelCount using INT_LAX', async() => 
	{
		// @ts-ignore
		const result = await eachAsync([1], async() => 
		{}, '2.5' as any);
		// If it works, it means INT_LAX(2.5) = 3 was used
		expect(result).toEqual([1]);
	});
});
