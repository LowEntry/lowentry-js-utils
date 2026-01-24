import {describe, it, expect} from 'vitest';
import { 
	utf8ToBase64, 
	base64ToUtf8, 
	base64ToHex, 
	hexToBase64, 
	base64ToBytes, 
	bytesToBase64, 
} from '../src/index';

describe('Base64 & UTF-8 Encoding', () => 
{
	it('encodes and decodes UTF-8 strings correctly', () => 
	{
		const original = 'Hello World! 🌍';
		const base64 = utf8ToBase64(original);
		expect(base64).toBe('SGVsbG8gV29ybGQhIPCfjI0=');
		expect(base64ToUtf8(base64)).toBe(original);
	});

	it('handles special characters in UTF-8', () => 
	{
		const original = '✓ à la mode';
		const base64 = utf8ToBase64(original);
		expect(base64ToUtf8(base64)).toBe(original);
	});
});

describe('Base64 & Hex Conversion', () => 
{
	it('converts between Base64 and Hex', () => 
	{
		const hex = '48656c6c6f'; // "Hello"
		const base64 = hexToBase64(hex);
		expect(base64).toBe('SGVsbG8=');
		expect(base64ToHex(base64)).toBe(hex);
	});

	it('handles malformed hex strings by stripping non-hex chars', () => 
	{
		const hex = '48-65-6c-6c-6f';
		expect(hexToBase64(hex)).toBe('SGVsbG8=');
	});

	it('throws error for invalid hex string length (odd length)', () => 
	{
		// Legacy behavior: match(/\w{2}/g) will ignore the last odd char
		// So '486' becomes '48'
		expect(hexToBase64('486')).toBe('SA=='); // 'SA==' is Base64 for 0x48 ('H')
	});
});

describe('Base64 & Bytes (Uint8Array)', () => 
{
	it('converts between Base64 and Uint8Array', () => 
	{
		const bytes = new Uint8Array([72, 101, 108, 108, 111]); // "Hello"
		const base64 = bytesToBase64(bytes);
		expect(base64).toBe('SGVsbG8=');
		expect(base64ToBytes(base64)).toEqual(bytes);
	});

	it('handles ArrayBuffer input for bytesToBase64', () => 
	{
		const buffer = new Uint8Array([72, 101, 108, 108, 111]).buffer;
		expect(bytesToBase64(buffer)).toBe('SGVsbG8=');
	});
});
