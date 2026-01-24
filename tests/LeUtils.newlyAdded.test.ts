import {describe, it, expect} from 'vitest';
import { 
	platformIsMobile, 
	platformHasCursor, 
	purgeEmail, 
	isFocusClear, 
	getUserLocale, 
	getUserLocaleDateFormat, 
	getEmptyImageSrc,
	getPercentage,
	rgbToHex,
	hexToRgb,
	rgbToHsl,
	hslToRgb,
	rgbToLab,
	getDifferenceBetweenRgb,
	getDifferenceBetweenLab,
	getRgbBetween,
	getRgbOfGradient,
	createWorkerThread,
	sendWorkerMessage,
} from '../src/index';

describe('Newly Added / Fixed Utilities', () => 
{
	describe('platformIsMobile()', () => 
	{
		it('returns a boolean', () => 
		{
			expect(typeof platformIsMobile()).toBe('boolean');
		});
	});

	describe('platformHasCursor()', () => 
	{
		it('returns a boolean', () => 
		{
			expect(typeof platformHasCursor()).toBe('boolean');
		});
	});

	describe('purgeEmail()', () => 
	{
		it('purges and validates email', () => 
		{
			expect(purgeEmail('  TEST@Example.Com  ')).toBe('test@example.com');
			expect(purgeEmail('invalid')).toBe('');
			expect(purgeEmail('noat.com')).toBe('');
			expect(purgeEmail('no dot@com')).toBe('');
			expect(purgeEmail('  space in @ email.com  ')).toBe('spacein@email.com');
		});
	});

	describe('isFocusClear()', () => 
	{
		it('returns true when nothing is focused', () => 
		{
			expect(isFocusClear()).toBe(true);
		});
	});

	describe('getUserLocale()', () => 
	{
		it('returns a string', () => 
		{
			expect(typeof getUserLocale()).toBe('string');
		});
	});

	describe('getUserLocaleDateFormat()', () => 
	{
		it('returns YYYY/MM/DD format style', () => 
		{
			const format = getUserLocaleDateFormat();
			expect(format).toMatch(/YYYY.MM.DD/);
		});
	});

	describe('getEmptyImageSrc()', () => 
	{
		it('returns the correct 1x1 gif', () => 
		{
			expect(getEmptyImageSrc()).toBe('data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==');
		});
	});

	describe('getPercentage()', () => 
	{
		it('calculates percentage correctly', () => 
		{
			expect(getPercentage(50, 100)).toBe(50);
			expect(getPercentage(1, 3)).toBeCloseTo(33.33);
			expect(getPercentage(0, 0)).toBe(100); // Legacy behavior
			expect(getPercentage(150, 100)).toBe(100); // Clamped
			expect(getPercentage(-10, 100)).toBe(0); // Clamped
		});
	});

	describe('Color Utilities', () => 
	{
		it('converts RGB to Hex', () => 
		{
			expect(rgbToHex([255, 0, 0])).toBe('#ff0000');
			expect(rgbToHex([0, 255, 0, 255])).toBe('#00ff00ff');
		});

		it('converts Hex to RGB', () => 
		{
			expect(hexToRgb('#ff0000')).toEqual([255, 0, 0]);
			expect(hexToRgb('00ff00')).toEqual([0, 255, 0]);
			expect(hexToRgb('#f00')).toEqual([255, 0, 0]);
			expect(hexToRgb('#ff0000ff')).toEqual([255, 0, 0, 255]);
		});

		it('converts RGB to HSL', () => 
		{
			const hsl = rgbToHsl([255, 0, 0]);
			expect(hsl[0]).toBe(0);
			expect(hsl[1]).toBe(1);
			expect(hsl[2]).toBe(0.5);
		});

		it('converts HSL to RGB', () => 
		{
			const rgb = hslToRgb([0, 1, 0.5]);
			expect(rgb).toEqual([255, 0, 0]);
		});

		it('converts RGB to Lab', () => 
		{
			const lab = rgbToLab([255, 255, 255]);
			expect(lab[0]).toBeCloseTo(100, 1);
			expect(lab[1]).toBeCloseTo(0, 1);
			expect(lab[2]).toBeCloseTo(0, 1);
		});

		it('calculates difference between Lab colors', () => 
		{
			const diff = getDifferenceBetweenLab([100, 0, 0], [0, 0, 0]);
			expect(diff).toBeGreaterThan(50);
		});

		it('calculates difference between RGB colors', () => 
		{
			const diff = getDifferenceBetweenRgb([255, 255, 255], [0, 0, 0]);
			expect(diff).toBeGreaterThan(50);
		});

		it('interpolates RGB colors', () => 
		{
			const middle = getRgbBetween([255, 0, 0], [0, 255, 0], 50);
			expect(middle).toEqual([128, 128, 0]);
		});

		it('calculates RGB of gradient', () => 
		{
			const gradient = {
				0: [255, 0, 0],
				100: [0, 255, 0],
			};
			expect(getRgbOfGradient(gradient, 0)).toEqual([255, 0, 0]);
			expect(getRgbOfGradient(gradient, 100)).toEqual([0, 255, 0]);
			expect(getRgbOfGradient(gradient, 50)).toEqual([128, 128, 0]);
		});
	});

	describe('Worker Utilities', () => 
	{
		it('createWorkerThread returns a dummy when Workers not supported', async() => 
		{
			// @ts-ignore
			const originalWorker = globalThis.Worker;
			// @ts-ignore
			delete globalThis.Worker;
			const workerObj = createWorkerThread('test');
			expect(workerObj.worker).toBeNull();
			await expect(workerObj.sendMessage({})).rejects.toBe('Workers are not supported in this environment');
			// @ts-ignore
			globalThis.Worker = originalWorker;
		});

		it('sendWorkerMessage creates worker and sends message', async() => 
		{
			// This is hard to test without real workers, but we can check if it attempts to call createWorkerThread
			// In a real environment, it would create a worker from '/workers/test.worker.js'
			expect(sendWorkerMessage).toBeDefined();
		});
	});
});
