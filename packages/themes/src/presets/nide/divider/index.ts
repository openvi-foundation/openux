import { definePreset } from '@openuxkit/styled';
import aura from '@openuxkit/themes/aura/divider';
import type { DividerDesignTokens } from '@openuxkit/themes/types/divider';

export default definePreset<Record<string, unknown>>(aura, {
    content: {
        color: '{text.muted.color}'
    },
    css: `
/* The line is drawn outwards from the content and clipped by the divider. It stops at the content on any
   background and follows every alignment, which the component sets inline. */
.p-divider:has(> .p-divider-content)::before {
    display: none;
}

.p-divider-horizontal:has(> .p-divider-content) {
    overflow-x: clip;
}

.p-divider-vertical:has(> .p-divider-content) {
    overflow-y: clip;
}

.p-divider-content {
    position: relative;
    background: transparent;
}

.p-divider-content::before,
.p-divider-content::after {
    content: '';
    position: absolute;
    border: 0 solid dt('divider.border.color');
}

.p-divider-dashed > .p-divider-content::before,
.p-divider-dashed > .p-divider-content::after {
    border-style: dashed;
}

.p-divider-dotted > .p-divider-content::before,
.p-divider-dotted > .p-divider-content::after {
    border-style: dotted;
}

.p-divider-horizontal > .p-divider-content::before,
.p-divider-horizontal > .p-divider-content::after {
    inset-block-start: 50%;
    width: 9999px;
    border-block-start-width: 1px;
}

.p-divider-horizontal > .p-divider-content::before {
    inset-inline-end: 100%;
}

.p-divider-horizontal > .p-divider-content::after {
    inset-inline-start: 100%;
}

.p-divider-vertical > .p-divider-content::before,
.p-divider-vertical > .p-divider-content::after {
    inset-inline-start: 50%;
    height: 9999px;
    border-inline-start-width: 1px;
}

.p-divider-vertical > .p-divider-content::before {
    inset-block-end: 100%;
}

.p-divider-vertical > .p-divider-content::after {
    inset-block-start: 100%;
}

.p-divider-content {
    font-size: 0.875rem;
    line-height: 1.25rem;
}
`
} satisfies DividerDesignTokens) as DividerDesignTokens;
