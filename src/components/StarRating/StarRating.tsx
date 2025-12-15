import React from 'react';

/**
 * Star Rating Component
 * 
 * An interactive rating component with hover effects.
 * 
 * @example
 * <StarRating value={3} onChange={(rating) => setRating(rating)} />
 */
export interface StarRatingProps {
    value: number;
    onChange?: (rating: number) => void;
    max?: number;
    size?: number;
    disabled?: boolean;
    readOnly?: boolean;
}

export function StarRating(props: StarRatingProps): JSX.Element {
    // TODO: Implement this component
    throw new Error('Not implemented');
}
