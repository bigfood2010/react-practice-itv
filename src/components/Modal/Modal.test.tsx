import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Modal } from './Modal';

describe('Modal', () => {
    it('should not render when isOpen is false', () => {
        render(
            <Modal isOpen={false} onClose={() => { }}>
                <p>Modal content</p>
            </Modal>
        );

        expect(screen.queryByText('Modal content')).not.toBeInTheDocument();
    });

    it('should render when isOpen is true', () => {
        render(
            <Modal isOpen={true} onClose={() => { }}>
                <p>Modal content</p>
            </Modal>
        );

        expect(screen.getByText('Modal content')).toBeInTheDocument();
    });

    it('should render title when provided', () => {
        render(
            <Modal isOpen={true} onClose={() => { }} title="Test Title">
                <p>Content</p>
            </Modal>
        );

        expect(screen.getByText('Test Title')).toBeInTheDocument();
    });

    it('should call onClose when overlay is clicked', () => {
        const onClose = vi.fn();
        render(
            <Modal isOpen={true} onClose={onClose} closeOnOverlayClick>
                <p>Content</p>
            </Modal>
        );

        fireEvent.click(screen.getByTestId('modal-overlay'));
        expect(onClose).toHaveBeenCalled();
    });

    it('should not close when modal content is clicked', () => {
        const onClose = vi.fn();
        render(
            <Modal isOpen={true} onClose={onClose} closeOnOverlayClick>
                <p>Content</p>
            </Modal>
        );

        fireEvent.click(screen.getByTestId('modal-content'));
        expect(onClose).not.toHaveBeenCalled();
    });

    it('should call onClose when Escape key is pressed', () => {
        const onClose = vi.fn();
        render(
            <Modal isOpen={true} onClose={onClose} closeOnEscape>
                <p>Content</p>
            </Modal>
        );

        fireEvent.keyDown(document, { key: 'Escape' });
        expect(onClose).toHaveBeenCalled();
    });

    it('should not close on Escape when closeOnEscape is false', () => {
        const onClose = vi.fn();
        render(
            <Modal isOpen={true} onClose={onClose} closeOnEscape={false}>
                <p>Content</p>
            </Modal>
        );

        fireEvent.keyDown(document, { key: 'Escape' });
        expect(onClose).not.toHaveBeenCalled();
    });

    it('should render close button', () => {
        const onClose = vi.fn();
        render(
            <Modal isOpen={true} onClose={onClose}>
                <p>Content</p>
            </Modal>
        );

        const closeButton = screen.getByRole('button', { name: /close/i });
        fireEvent.click(closeButton);
        expect(onClose).toHaveBeenCalled();
    });

    it('should have correct ARIA attributes', () => {
        render(
            <Modal isOpen={true} onClose={() => { }} title="Accessible Modal">
                <p>Content</p>
            </Modal>
        );

        const dialog = screen.getByRole('dialog');
        expect(dialog).toHaveAttribute('aria-modal', 'true');
        expect(dialog).toHaveAttribute('aria-labelledby');
    });

    it('should trap focus inside modal', () => {
        render(
            <Modal isOpen={true} onClose={() => { }}>
                <button>Button 1</button>
                <button>Button 2</button>
            </Modal>
        );

        const dialog = screen.getByRole('dialog');
        expect(document.activeElement).toBe(dialog);
    });
});
