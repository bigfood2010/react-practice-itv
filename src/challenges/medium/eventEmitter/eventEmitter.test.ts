import { describe, it, expect, vi } from 'vitest';
import { createEventEmitter } from './eventEmitter';

describe('createEventEmitter', () => {
    it('should emit events to subscribers', () => {
        const emitter = createEventEmitter();
        const callback = vi.fn();

        emitter.on('test', callback);
        emitter.emit('test', 'data');

        expect(callback).toHaveBeenCalledWith('data');
    });

    it('should handle multiple subscribers', () => {
        const emitter = createEventEmitter();
        const callback1 = vi.fn();
        const callback2 = vi.fn();

        emitter.on('test', callback1);
        emitter.on('test', callback2);
        emitter.emit('test', 'data');

        expect(callback1).toHaveBeenCalledWith('data');
        expect(callback2).toHaveBeenCalledWith('data');
    });

    it('should pass multiple arguments', () => {
        const emitter = createEventEmitter();
        const callback = vi.fn();

        emitter.on('test', callback);
        emitter.emit('test', 'arg1', 'arg2', 'arg3');

        expect(callback).toHaveBeenCalledWith('arg1', 'arg2', 'arg3');
    });

    it('should unsubscribe with returned function', () => {
        const emitter = createEventEmitter();
        const callback = vi.fn();

        const unsubscribe = emitter.on('test', callback);
        emitter.emit('test', 'first');
        unsubscribe();
        emitter.emit('test', 'second');

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith('first');
    });

    it('should unsubscribe with off method', () => {
        const emitter = createEventEmitter();
        const callback = vi.fn();

        emitter.on('test', callback);
        emitter.emit('test', 'first');
        emitter.off('test', callback);
        emitter.emit('test', 'second');

        expect(callback).toHaveBeenCalledTimes(1);
    });

    it('should handle different events separately', () => {
        const emitter = createEventEmitter();
        const callback1 = vi.fn();
        const callback2 = vi.fn();

        emitter.on('event1', callback1);
        emitter.on('event2', callback2);

        emitter.emit('event1', 'data1');

        expect(callback1).toHaveBeenCalledWith('data1');
        expect(callback2).not.toHaveBeenCalled();
    });

    it('should handle once - trigger only once', () => {
        const emitter = createEventEmitter();
        const callback = vi.fn();

        emitter.once('test', callback);
        emitter.emit('test', 'first');
        emitter.emit('test', 'second');

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith('first');
    });

    it('should return unsubscribe function from once', () => {
        const emitter = createEventEmitter();
        const callback = vi.fn();

        const unsubscribe = emitter.once('test', callback);
        unsubscribe();
        emitter.emit('test', 'data');

        expect(callback).not.toHaveBeenCalled();
    });

    it('should not throw when emitting event with no listeners', () => {
        const emitter = createEventEmitter();
        expect(() => emitter.emit('nonexistent', 'data')).not.toThrow();
    });

    it('should not throw when removing non-existent listener', () => {
        const emitter = createEventEmitter();
        const callback = vi.fn();
        expect(() => emitter.off('nonexistent', callback)).not.toThrow();
    });
});
