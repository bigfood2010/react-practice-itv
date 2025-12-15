import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Accordion } from './Accordion';

const mockItems = [
    { id: '1', title: 'Section 1', content: 'Content 1' },
    { id: '2', title: 'Section 2', content: 'Content 2' },
    { id: '3', title: 'Section 3', content: 'Content 3' },
];

describe('Accordion', () => {
    it('should render all section titles', () => {
        render(<Accordion items={mockItems} />);

        expect(screen.getByText('Section 1')).toBeInTheDocument();
        expect(screen.getByText('Section 2')).toBeInTheDocument();
        expect(screen.getByText('Section 3')).toBeInTheDocument();
    });

    it('should hide content initially', () => {
        render(<Accordion items={mockItems} />);

        expect(screen.queryByText('Content 1')).not.toBeVisible();
    });

    it('should show content when header is clicked', () => {
        render(<Accordion items={mockItems} />);

        fireEvent.click(screen.getByText('Section 1'));

        expect(screen.getByText('Content 1')).toBeVisible();
    });

    it('should hide content when clicked again', () => {
        render(<Accordion items={mockItems} />);

        fireEvent.click(screen.getByText('Section 1'));
        expect(screen.getByText('Content 1')).toBeVisible();

        fireEvent.click(screen.getByText('Section 1'));
        expect(screen.queryByText('Content 1')).not.toBeVisible();
    });

    it('should close other sections when one is opened (single mode)', () => {
        render(<Accordion items={mockItems} />);

        fireEvent.click(screen.getByText('Section 1'));
        expect(screen.getByText('Content 1')).toBeVisible();

        fireEvent.click(screen.getByText('Section 2'));
        expect(screen.queryByText('Content 1')).not.toBeVisible();
        expect(screen.getByText('Content 2')).toBeVisible();
    });

    it('should allow multiple sections open when allowMultiple is true', () => {
        render(<Accordion items={mockItems} allowMultiple />);

        fireEvent.click(screen.getByText('Section 1'));
        fireEvent.click(screen.getByText('Section 2'));

        expect(screen.getByText('Content 1')).toBeVisible();
        expect(screen.getByText('Content 2')).toBeVisible();
    });

    it('should respect defaultOpenIds', () => {
        render(<Accordion items={mockItems} defaultOpenIds={['2']} />);

        expect(screen.queryByText('Content 1')).not.toBeVisible();
        expect(screen.getByText('Content 2')).toBeVisible();
    });

    it('should have correct ARIA attributes', () => {
        render(<Accordion items={mockItems} />);

        const button = screen.getByRole('button', { name: 'Section 1' });
        expect(button).toHaveAttribute('aria-expanded', 'false');

        fireEvent.click(button);
        expect(button).toHaveAttribute('aria-expanded', 'true');
    });

    it('should handle empty items', () => {
        render(<Accordion items={[]} />);
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('should be keyboard accessible', () => {
        render(<Accordion items={mockItems} />);

        const button = screen.getByRole('button', { name: 'Section 1' });
        fireEvent.keyDown(button, { key: 'Enter' });

        expect(screen.getByText('Content 1')).toBeVisible();
    });
});
