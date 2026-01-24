/**
 * LeTypes - Type validation and conversion utilities
 */

/**
 * Checks if a value is set (not null and not undefined).
 */
export function ISSET(value: unknown): boolean
{
	return (value !== null) && (typeof value !== 'undefined');
}

/**
 * Converts value to string. Returns empty string if not set.
 */
export function STRING(value: unknown): string
{
	if(!ISSET(value))
	{
		return '';
	}
	if(typeof value === 'string')
	{
		return value;
	}
	if(typeof value === 'number' || typeof value === 'boolean')
	{
		return String(value);
	}
	if(typeof value === 'symbol')
	{
		return value.description ?? '';
	}
	if(typeof value === 'bigint')
	{
		return value.toString();
	}
	try
	{
		if(typeof value === 'object' && value !== null)
		{
			if(Object.getPrototypeOf(value) === null)
			{
				// Type guard: check if toString exists and is a function
				if('toString' in value && typeof value.toString === 'function' && value.toString !== Object.prototype.toString)
				{
					try
					{
						const result = value.toString();
						if(typeof result === 'string')
						{
							return result;
						}
					}
					catch(error)
					{
						// Ignore error
					}
				}
				return '';
			}
			return String(value);
		}
		return String(value);
	}
	catch(error)
	{
		return '';
	}
}

/**
 * Checks if value is an array.
 */
export function IS_ARRAY(value: unknown): value is unknown[]
{
	return Array.isArray(value);
}

/**
 * Ensures value is an array. Wraps in array if not already one.
 */
export function ARRAY(value: unknown): unknown[]
{
	if(Array.isArray(value))
	{
		return value;
	}
	if(typeof value === 'undefined')
	{
		return [];
	}
	return [value];
}

/**
 * Checks if value is an object (and not an array).
 */
export function IS_OBJECT(value: unknown): value is Record<string, unknown>
{
	return (typeof value === 'object') && (value !== null) && !Array.isArray(value);
}

/**
 * Ensures value is an object. Returns empty object if not set.
 */
export function OBJECT(value: unknown): Record<string, unknown>
{
	if(IS_OBJECT(value))
	{
		return value;
	}
	return {};
}

/**
 * Converts value to number. Returns 0 if NaN.
 */
export function FLOAT(value: unknown): number
{
	if(typeof value === 'symbol')
	{
		const v = Number(value.description ?? '');
		return isNaN(v) ? 0 : v;
	}
	if(typeof value === 'bigint')
	{
		if(value > BigInt(Number.MAX_SAFE_INTEGER))
		{
			return Number.MAX_SAFE_INTEGER;
		}
		if(value < BigInt(Number.MIN_SAFE_INTEGER))
		{
			return Number.MIN_SAFE_INTEGER;
		}
		return Number(value);
	}
	const v = Number(value);
	if(!isNaN(v))
	{
		return v;
	}
	return 0;
}

/**
 * Converts value to integer. Returns 0 if NaN.
 */
export function INT(value: unknown): number
{
	return Math.round(FLOAT(value));
}

/**
 * Returns first set string among arguments.
 */
export function STRING_ANY(...values: unknown[]): string
{
	for(const value of values)
	{
		if(ISSET(value))
		{
			return STRING(value);
		}
	}
	return '';
}

/**
 * Returns first set float among arguments.
 */
export function FLOAT_ANY(...values: unknown[]): number
{
	for(const value of values)
	{
		if(ISSET(value))
		{
			const v = FLOAT(value);
			if(v !== 0 || value === 0 || value === '0')
			{
				return v;
			}
		}
	}
	return 0;
}

/**
 * Returns first set integer among arguments.
 */
export function INT_ANY(...values: unknown[]): number
{
	return Math.round(FLOAT_ANY(...values));
}

/**
 * Converts value to boolean.
 * Matches strings "true", "1", "yes", "on" (case-insensitive).
 */
export function BOOL(value: unknown): boolean
{
	return BOOL_ANY(value);
}

/**
 * Returns the first non-null non-undefined boolean-castable value as a boolean.
 */
export function BOOL_ANY(...values: unknown[]): boolean
{
	for(const value of values)
	{
		if(!ISSET(value))
		{
			continue;
		}
		if(typeof value === 'boolean')
		{
			return value;
		}
		if(typeof value === 'number')
		{
			if(!isNaN(value))
			{
				return value !== 0;
			}
			return false;
		}
		if(typeof value === 'string')
		{
			const s = value.toLowerCase().trim();
			if((s === '') || (s === 'false') || (s === 'no') || (s === 'off') || (s === '0'))
			{
				return false;
			}
			if((s === 'true') || (s === 'yes') || (s === 'on') || (s === '1'))
			{
				return true;
			}
			const float = Number(s);
			if(!isNaN(float))
			{
				return float !== 0;
			}
			continue;
		}
		if(Array.isArray(value) || (typeof value === 'object' && value !== null))
		{
			return true;
		}
	}
	return false;
}

const REGEX_ALL_NON_FLOAT_CHARACTERS = /[^0-9.-]/g;

/**
 * Lax float conversion. Strips non-numeric characters.
 */
export function FLOAT_LAX(value: unknown): number
{
	if(typeof value === 'number')
	{
		return isNaN(value) ? 0 : value;
	}
	const s = STRING(value).replace(REGEX_ALL_NON_FLOAT_CHARACTERS, '');
	if(s === '')
	{
		return 0;
	}
	const v = parseFloat(s);
	if(!isNaN(v))
	{
		return v;
	}
	return 0;
}

/**
 * Lax integer conversion.
 */
export function INT_LAX(value: unknown): number
{
	return Math.round(FLOAT_LAX(value));
}

/**
 * Returns first set lax float.
 */
export function FLOAT_LAX_ANY(...values: unknown[]): number
{
	for(const value of values)
	{
		if(ISSET(value))
		{
			const v = FLOAT_LAX(value);
			if(v !== 0 || value === 0 || value === '0')
			{
				return v;
			}
		}
	}
	return 0;
}

/**
 * Returns first set lax integer.
 */
export function INT_LAX_ANY(...values: unknown[]): number
{
	return Math.round(FLOAT_LAX_ANY(...values));
}
