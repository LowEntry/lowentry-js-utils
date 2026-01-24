/**
 * SerializableMap class extends the native Map to provide a JSON representation.
 *
 * This class can only have string keys, as JSON does not support non-string keys.
 */
export class SerializableMap<K, V> extends Map<K, V>
{
	/**
	 * Returns a JSON representation of the map.
	 *
	 * @returns {Record<string, V>}
	 */
	toJSON(): Record<string, V>
	{
		// Map is iterable and provides [key, value] pairs which Object.fromEntries expects
		// Type guard: verify this is iterable
		if(this && typeof this === 'object' && Symbol.iterator in this)
		{
			const entries: [string, V][] = [];
			for(const [key, value] of this)
			{
				// Type guard: ensure key is string (required for JSON)
				const stringKey = typeof key === 'string' ? key : String(key);
				entries.push([stringKey, value]);
			}
			return Object.fromEntries(entries);
		}
		return {};
	}
}
