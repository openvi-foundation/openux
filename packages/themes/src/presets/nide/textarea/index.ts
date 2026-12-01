import { definePreset } from '@openuxkit/styled';
import aura from '@openuxkit/themes/aura/textarea';
import { filledPlaceholder } from '../filled';
import type { TextareaDesignTokens } from '@openuxkit/themes/types/textarea';

export default definePreset<Record<string, unknown>>(aura, {
    root: {
        paddingY: '0.5rem'
    },
    css: `${filledPlaceholder('.p-textarea.p-variant-filled::placeholder')}
.p-textarea {
    min-height: 4rem;
    line-height: 1.25rem;
}

.p-textarea:not(.p-textarea-sm, .p-textarea-lg) {
    font-size: 0.875rem;
}

@media (max-width: 47.99rem) {
    .p-textarea:not(.p-textarea-sm, .p-textarea-lg) {
        font-size: 1rem;
    }
}
`
} satisfies TextareaDesignTokens) as TextareaDesignTokens;
