import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StarRating } from './StarRating';

describe('StarRating', () => {
    it('should render 5 stars by default', () => {
        render(<StarRating value={0} />);
        const stars = screen.getAllByRole('button');
        expect(stars).toHaveLength(5);
    });

    it('should render custom number of stars', () => {
        render(<StarRating value={0} max={10} />);
        const stars = screen.getAllByRole('button');
        expect(stars).toHaveLength(10);
    });

    it('should show correct filled stars based on value', () => {
        render(<StarRating value={3} />);
        const filledStars = screen.getAllByTestId('star-filled');
        expect(filledStars).toHaveLength(3);
    });

    it('should call onChange when star is clicked', () => {
        const onChange = vi.fn();
        render(<StarRating value={0} onChange={onChange} />);

        const stars = screen.getAllByRole('button');
        fireEvent.click(stars[2]); // Click 3rd star

        expect(onChange).toHaveBeenCalledWith(3);
    });

    it('should show hover state', () => {
        render(<StarRating value={0} onChange={() => { }} />);

        const stars = screen.getAllByRole('button');
        fireEvent.mouseEnter(stars[3]); // Hover 4th star

        const hoveredStars = screen.getAllByTestId('star-hovered');
        expect(hoveredStars.length).toBeGreaterThanOrEqual(4);
    });

    it('should clear hover state on mouse leave', () => {
        render(<StarRating value={2} onChange={() => { }} />);

        const container = screen.getByTestId('star-rating');
        const stars = screen.getAllByRole('button');

        fireEvent.mouseEnter(stars[4]);
        fireEvent.mouseLeave(container);

        const filledStars = screen.getAllByTestId('star-filled');
        expect(filledStars).toHaveLength(2);
    });

    it('should not call onChange when disabled', () => {
        const onChange = vi.fn();
        render(<StarRating value={0} onChange={onChange} disabled />);

        const stars = screen.getAllByRole('button');
        fireEvent.click(stars[2]);

        expect(onChange).not.toHaveBeenCalled();
    });

    it('should not show hover state when readOnly', () => {
        render(<StarRating value={3} readOnly />);

        const stars = screen.getAllByRole('button');
        fireEvent.mouseEnter(stars[4]);

        const hoveredStars = screen.queryAllByTestId('star-hovered');
        expect(hoveredStars).toHaveLength(0);
    });

    it('should be keyboard accessible', () => {
        const onChange = vi.fn();
        render(<StarRating value={0} onChange={onChange} />);

        const stars = screen.getAllByRole('button');
        fireEvent.keyDown(stars[2], { key: 'Enter' });

        expect(onChange).toHaveBeenCalledWith(3);
    });
});
