import {describe, it, expect} from 'vitest';
import {uniqueId, timestamp, isGeneratorFunction} from '../src/index';

describe('uniqueId()', () => 
{
	it('generates unique ID', () => 
	{
		const id1 = uniqueId();
		const id2 = uniqueId();
		expect(id1).not.toBe(id2);
	});

	it('returns string', () => 
	{
		expect(typeof uniqueId()).toBe('string');
	});

	it('generates many unique IDs', () => 
	{
		const ids = new Set();
		for (let i = 0; i < 1000; i++) 
		{
			ids.add(uniqueId());
		}
		expect(ids.size).toBe(1000);
	});
});

describe('timestamp()', () => 
{
	it('returns current timestamp', () => 
	{
		const ts = timestamp();
		// Legacy: returns a base64-encoded string
		expect(typeof ts).toBe('string');
		expect(ts.length).toBeGreaterThan(0);
	});
});

describe('isGeneratorFunction()', () => 
{
	it('returns true for generator function', () => 
	{
		function* gen() 
		{
			yield 1; 
		}
		expect(isGeneratorFunction(gen)).toBe(true);
	});

	it('returns false for regular function', () => 
	{
		function regular() 
		{
			return 1; 
		}
		expect(isGeneratorFunction(regular)).toBe(false);
	});

	it('returns false for arrow function', () => 
	{
		const arrow = () => 
		{};
		expect(isGeneratorFunction(arrow)).toBe(false);
	});

	it('returns false for non-function', () => 
	{
		expect(isGeneratorFunction({})).toBe(false);
		expect(isGeneratorFunction(null)).toBe(false);
	});
});


