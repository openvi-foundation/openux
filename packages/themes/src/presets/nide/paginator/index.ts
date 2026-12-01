import { definePreset } from '@openuxkit/styled';
import aura from '@openuxkit/themes/aura/paginator';
import type { PaginatorDesignTokens } from '@openuxkit/themes/types/paginator';

export default definePreset<Record<string, unknown>>(aura, {
    root: {
        background: 'transparent',
        padding: '0.5rem 1rem',
        gap: '0.25rem'
    },
    navButton: {
        selectedBackground: '{content.background}',
        color: '{text.color}',
        hoverColor: '{text.color}',
        selectedColor: '{text.color}',
        width: '2.25rem',
        height: '2.25rem',
        borderRadius: '{border.radius.md}'
    },
    css: `
.p-paginator {
    font-size: 0.875rem;
}

/* Only a standalone paginator is see-through; inside these it continues their surface. */
:is(.p-datatable, .p-treetable, .p-dataview) .p-paginator {
    background: dt('content.background');
}

.p-paginator-page.p-paginator-page-selected {
    box-shadow: inset 0 0 0 1px dt('form.field.border.color'), dt('form.field.shadow');
}

/* The inset border and the 1px ring make one 2px line. */
.p-paginator-page.p-paginator-page-selected:focus-visible {
    box-shadow: inset 0 0 0 1px dt('focus.ring.color');
    outline-width: 1px;
}
`
} satisfies PaginatorDesignTokens) as PaginatorDesignTokens;
