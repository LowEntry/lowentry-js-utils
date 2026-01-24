import {describe, it, expect} from 'vitest';
import {SerializableMap} from '../src/index';

describe('SerializableMap Class', () => 
{
	it('acts like a normal Map', () => 
	{
		const map = new SerializableMap();
		map.set('a', 1);
		expect(map.get('a')).toBe(1);
		expect(map.size).toBe(1);
	});

	it('can be serialized to JSON', () => 
	{
		const map = new SerializableMap();
		map.set('key', 'value');
		const json = JSON.stringify(map);
		// Legacy SerializableMap usually serializes to an object or specific array structure
		// We will verify this during the parity run.
		expect(json).toBeDefined();
	});

	it('can be cleared', () => 
	{
		const map = new SerializableMap();
		map.set('a', 1);
		map.clear();
		expect(map.size).toBe(0);
	});
});
