import { definePreset } from '@openuxkit/styled';
import aura from '@openuxkit/themes/aura/fieldset';
import type { FieldsetDesignTokens } from '@openuxkit/themes/types/fieldset';

export default definePreset<Record<string, unknown>>(aura, {
    legend: {
        // The browser already breaks the border behind the legend, so it needs no background of its own.
        background: 'transparent',
        fontWeight: '500'
    },
    css: `
.p-fieldset {
    font-size: 0.875rem;
    line-height: 1.4286;
}
`
} satisfies FieldsetDesignTokens) as FieldsetDesignTokens;
