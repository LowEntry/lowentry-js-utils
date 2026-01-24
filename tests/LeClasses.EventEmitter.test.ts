import {describe, it, expect, vi} from 'vitest';
import {EventEmitter} from '../src/index';

describe('EventEmitter Class', () => 
{
	it('registers and emits events', () => 
	{
		const emitter = new EventEmitter();
		const cb = vi.fn();
		emitter.on('test', cb);
		emitter.emit('test', 1, 2, 3);
		expect(cb).toHaveBeenCalledWith(1, 2, 3);
	});

	it('can remove specific listeners', () => 
	{
		const emitter = new EventEmitter();
		const cb = vi.fn();
		emitter.on('test', cb);
		emitter.off('test', cb);
		emitter.emit('test');
		expect(cb).not.toHaveBeenCalled();
	});

	it('handles "once" listeners', () => 
	{
		const emitter = new EventEmitter();
		const cb = vi.fn();
		emitter.once('test', cb);
		emitter.emit('test');
		emitter.emit('test');
		expect(cb).toHaveBeenCalledTimes(1);
	});

	it('removes all listeners for an event', () => 
	{
		const emitter = new EventEmitter();
		const cb1 = vi.fn();
		const cb2 = vi.fn();
		emitter.on('test', cb1);
		emitter.on('test', cb2);
		emitter.clear('test');
		emitter.emit('test');
		expect(cb1).not.toHaveBeenCalled();
		expect(cb2).not.toHaveBeenCalled();
	});
});
