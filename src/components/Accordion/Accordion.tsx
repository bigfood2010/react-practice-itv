import React from 'react';

/**
 * Accordion Component
 * 
 * An expandable/collapsible content component.
 * 
 * @example
 * <Accordion items={[
 *   { title: 'Section 1', content: 'Content 1' },
 *   { title: 'Section 2', content: 'Content 2' },
 * ]} />
 */
export interface AccordionItem {
    id: string;
    title: string;
    content: React.ReactNode;
}

export interface AccordionProps {
    items: AccordionItem[];
    allowMultiple?: boolean; // Allow multiple sections open
    defaultOpenIds?: string[]; // Initially open sections
}

export function Accordion(props: AccordionProps): JSX.Element {
    // TODO: Implement this component
    throw new Error('Not implemented');
}
