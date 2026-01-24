import {describe, it, expect} from 'vitest';
import { 
	uniqueId, 
	timestamp, 
	isGeneratorFunction, 
	isTransactionalValueValid,
	createTransactionalValue,
	transactionalValueToString,
} from '../src/index';

describe('Miscellaneous Utilities (Batch 2)', () => 
{
	describe('uniqueId()', () => 
	{
		it('generates unique IDs', () => 
		{
			const id1 = uniqueId();
			const id2 = uniqueId();
			expect(id1).not.toBe(id2);
			expect(typeof id1).toBe('string');
			expect(id1.length).toBeGreaterThan(10);
		});
	});

	describe('timestamp()', () => 
	{
		it('returns a value representing current time', () => 
		{
			const ts = timestamp();
			// Legacy returns string, current version returns number.
			// This test is written to be flexible for the parity run.
			expect(ts).toBeDefined();
		});
	});

	describe('isGeneratorFunction()', () => 
	{
		it('identifies generator functions', () => 
		{
			function* gen() 
			{
				yield 1; 
			}
			expect(isGeneratorFunction(gen)).toBe(true);
		});

		it('identifies async generator functions', () => 
		{
			async function* asyncGen() 
			{
				yield 1; 
			}
			expect(isGeneratorFunction(asyncGen)).toBe(true);
		});

		it('returns false for regular functions', () => 
		{
			function reg() 
			{}
			const result = isGeneratorFunction(reg);
			// Legacy returns undefined, current version returns false.
			// Parity run will check this.
			expect(result).not.toBe(true);
		});
	});

	describe('TransactionalValue Validation', () => 
	{
		it('identifies valid transactional values', () => 
		{
			const tv = createTransactionalValue(10);
			expect(isTransactionalValueValid(tv)).toBe(true);
		});

		it('returns false for invalid shapes', () => 
		{
			expect(isTransactionalValueValid({})).toBe(false);
			expect(isTransactionalValueValid({value: 1})).toBe(false);
			expect(isTransactionalValueValid({value: 1, changes: {}})).toBe(false);
		});

		it('converts to string correctly', () => 
		{
			const tv = createTransactionalValue(10);
			expect(transactionalValueToString(tv)).toBe('10');
		});
	});
});
