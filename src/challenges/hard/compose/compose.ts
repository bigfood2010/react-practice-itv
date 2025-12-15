/**
 * Compose Functions
 * 
 * Create a function that composes multiple functions together.
 * Functions are executed right-to-left.
 * 
 * @example
 * const add1 = x => x + 1;
 * const double = x => x * 2;
 * const composed = compose(add1, double);
 * composed(5) // (5 * 2) + 1 = 11
 */
export function compose<T>(...funcs: Array<(arg: T) => T>): (arg: T) => T {
    // TODO: Implement this function
    throw new Error('Not implemented');
}

/**
 * Pipe Functions (Bonus)
 * 
 * Like compose, but functions are executed left-to-right.
 */
export function pipe<T>(...funcs: Array<(arg: T) => T>): (arg: T) => T {
    // TODO: Implement this function
    throw new Error('Not implemented');
}
