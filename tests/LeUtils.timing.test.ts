import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest';
import {setTimeout as leSetTimeout, setInterval as leSetInterval, promiseTimeout} from '../src/index';

describe('Timing Utilities (setTimeout)', () => 
{
	beforeEach(() => 
	{
		vi.useFakeTimers();
	});
	afterEach(() => 
	{
		vi.useRealTimers();
	});

	it('executes callback after delay', () => 
	{
		const cb = vi.fn();
		leSetTimeout(cb, 100);
		vi.advanceTimersByTime(100);
		expect(cb).toHaveBeenCalled();
	});

	it('provides deltaTime to callback', () => 
	{
		let dt = 0;
		leSetTimeout((d) => 
		{
			dt = d; 
		}, 100);
		vi.advanceTimersByTime(100);
		expect(dt).toBeGreaterThan(0);
	});

	it('can be removed', () => 
	{
		const cb = vi.fn();
		const handler = leSetTimeout(cb, 100);
		handler.remove();
		vi.advanceTimersByTime(100);
		expect(cb).not.toHaveBeenCalled();
	});
});

describe('Timing Utilities (setInterval)', () => 
{
	beforeEach(() => 
	{
		vi.useFakeTimers();
	});
	afterEach(() => 
	{
		vi.useRealTimers();
	});

	it('executes repeatedly', () => 
	{
		const cb = vi.fn();
		leSetInterval(cb, 100);
		vi.advanceTimersByTime(300);
		expect(cb).toHaveBeenCalledTimes(3);
	});

	it('fires immediately if requested', () => 
	{
		const cb = vi.fn();
		leSetInterval(cb, 100, true);
		expect(cb).toHaveBeenCalledTimes(1);
	});

	it('can be removed', () => 
	{
		const cb = vi.fn();
		const handler = leSetInterval(cb, 100);
		vi.advanceTimersByTime(100);
		handler.remove();
		vi.advanceTimersByTime(100);
		expect(cb).toHaveBeenCalledTimes(1);
	});
});

describe('promiseTimeout', () => 
{
	it('resolves after delay', async() => 
	{
		const start = Date.now();
		await promiseTimeout(50);
		const duration = Date.now() - start;
		expect(duration).toBeGreaterThanOrEqual(40); // Close to 50
	});

	it('resolves immediately for 0 or negative', async() => 
	{
		const start = Date.now();
		await promiseTimeout(0);
		expect(Date.now() - start).toBeLessThan(10);
	});
});
