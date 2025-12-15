/**
 * Group By Key
 * 
 * Group an array of objects by a specified key.
 * 
 * @example
 * groupByKey([{type: 'a', val: 1}, {type: 'b', val: 2}, {type: 'a', val: 3}], 'type')
 * // { a: [{type: 'a', val: 1}, {type: 'a', val: 3}], b: [{type: 'b', val: 2}] }
 */
export function groupByKey<T extends Record<string, any>>(
    array: T[],
    key: keyof T
): Record<string, T[]> {
    // TODO: Implement this function
    throw new Error('Not implemented');
}
