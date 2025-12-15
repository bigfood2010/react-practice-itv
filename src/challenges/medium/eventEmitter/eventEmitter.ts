/**
 * Event Emitter
 * 
 * Implement a simple event emitter (pub/sub pattern).
 * 
 * @example
 * const emitter = createEventEmitter();
 * const unsubscribe = emitter.on('event', (data) => console.log(data));
 * emitter.emit('event', { message: 'hello' });
 * unsubscribe();
 */
export interface EventEmitter {
    on: (event: string, callback: (...args: any[]) => void) => () => void;
    emit: (event: string, ...args: any[]) => void;
    off: (event: string, callback: (...args: any[]) => void) => void;
    once: (event: string, callback: (...args: any[]) => void) => () => void;
}

export function createEventEmitter(): EventEmitter {
    // TODO: Implement this function
    throw new Error('Not implemented');
}
