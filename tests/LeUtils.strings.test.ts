import {describe, it, expect} from 'vitest';
import {capitalize, endsWithAny, startsWithAny, trim, trimStart, trimEnd} from '../src/index';

describe('capitalize()', () => 
{
	it('capitalizes first letter', () => 
	{
		expect(capitalize('hello')).toBe('Hello');
	});

	it('handles already capitalized', () => 
	{
		expect(capitalize('Hello')).toBe('Hello');
	});

	it('handles empty string', () => 
	{
		expect(capitalize('')).toBe('');
	});

	it('trims before capitalizing', () => 
	{
		expect(capitalize('  hello  ')).toBe('Hello');
	});

	it('handles single character', () => 
	{
		expect(capitalize('a')).toBe('A');
	});

	it('handles unicode', () => 
	{
		expect(capitalize('ñoño')).toBe('Ñoño');
	});

	it('handles all caps', () => 
	{
		expect(capitalize('HELLO')).toBe('HELLO');
	});

	it('handles number string', () => 
	{
		expect(capitalize('123')).toBe('123');
	});
});

describe('endsWithAny()', () => 
{
	it('returns true if string ends with any character in string', () => 
	{
		expect(endsWithAny('hello', 'xo')).toBe(true); // ends with 'o'
	});

	it('returns false if no match', () => 
	{
		expect(endsWithAny('hello', 'xy')).toBe(false);
	});

	it('handles array of endings', () => 
	{
		expect(endsWithAny('hello', ['x', 'o'])).toBe(true);
		expect(endsWithAny('hello', ['x', 'y'])).toBe(false);
	});

	it('handles multi-character endings in array', () => 
	{
		expect(endsWithAny('hello', ['lo', 'world'])).toBe(true);
	});

	it('handles empty string', () => 
	{
		expect(endsWithAny('', 'x')).toBe(false);
	});

	it('handles empty endings array', () => 
	{
		expect(endsWithAny('hello', [])).toBe(false); // No endings to check
	});
});

describe('startsWithAny()', () => 
{
	it('returns true if string starts with any character', () => 
	{
		expect(startsWithAny('hello', 'xh')).toBe(true);
	});

	it('returns false if no match', () => 
	{
		expect(startsWithAny('hello', 'xy')).toBe(false);
	});

	it('handles array of prefixes', () => 
	{
		expect(startsWithAny('hello', ['x', 'h'])).toBe(true);
	});

	it('handles multi-character prefixes', () => 
	{
		expect(startsWithAny('hello', ['he', 'world'])).toBe(true);
	});
});

describe('trim() - Custom Character Trimming', () => 
{
	it('trims specified characters from both ends', () => 
	{
		expect(trim('xxhelloxx', 'x')).toBe('hello');
	});

	it('trims multiple characters', () => 
	{
		expect(trim('xyzhellozyx', 'xyz')).toBe('hello');
	});

	it('trims repeatedly', () => 
	{
		expect(trim('xxxhelloxxx', 'x')).toBe('hello');
	});

	it('handles array of characters', () => 
	{
		expect(trim('xyhelloxy', ['x', 'y'])).toBe('hello');
	});
});

describe('trimStart() - Custom Character Trimming', () => 
{
	it('trims from start only', () => 
	{
		expect(trimStart('xxhelloxx', 'x')).toBe('helloxx');
	});

	it('trims repeatedly from start', () => 
	{
		expect(trimStart('xxxhello', 'x')).toBe('hello');
	});
});

describe('trimEnd() - Custom Character Trimming', () => 
{
	it('trims from end only', () => 
	{
		expect(trimEnd('xxhelloxx', 'x')).toBe('xxhello');
	});

	it('trims repeatedly from end', () => 
	{
		expect(trimEnd('helloxxx', 'x')).toBe('hello');
	});

	it('handles empty string or empty trim chars', () => 
	{
		expect(trimEnd('', ' ')).toBe('');
		expect(trimEnd('abc', '')).toBe('abc');
	});
});

describe('trimStart() - Custom Character Trimming', () => 
{
	it('trims from start only', () => 
	{
		expect(trimStart('xxhelloxx', 'x')).toBe('helloxx');
	});

	it('handles array of trim chars', () => 
	{
		expect(trimStart('xyhello', ['x', 'y'])).toBe('hello');
	});
});

describe('capitalize() - Edge Cases', () => 
{
	it('handles non-string inputs', () => 
	{
		expect(capitalize(null)).toBe('');
		expect(capitalize(123)).toBe('123');
	});

	it('handles empty or whitespace strings', () => 
	{
		expect(capitalize('')).toBe('');
		expect(capitalize('   ')).toBe('');
	});
});

describe('startsWithAny() / endsWithAny() - Edge Cases', () => 
{
	it('handles empty inputs', () => 
	{
		expect(startsWithAny('', '')).toBe(false); // Match old behavior
		expect(endsWithAny('abc', [])).toBe(false);
	});

	it('handles non-string target', () => 
	{
		expect(startsWithAny(123, '1')).toBe(true);
	});
});

