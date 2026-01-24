// Main entry point for @lowentry/utils

// eslint-disable-next-line @typescript-eslint/naming-convention
import * as LeUtilsFunctions from './LeUtils';

export * from './LeTypes';
export * from './LeUtils';
export * from './classes/EventEmitter';
export * from './classes/LinkedList';
export * from './classes/SerializableMap';
export * from './classes/TreeSet';

export const LeUtils = {
	...LeUtilsFunctions,
};

