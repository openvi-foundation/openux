import { definePreset } from '@openuxkit/styled';
import aura from '@openuxkit/themes/aura/inputtext';
import { filledPlaceholder } from '../filled';
import type { InputTextDesignTokens } from '@openuxkit/themes/types/inputtext';

export default definePreset<Record<string, unknown>>(aura, {
    css: `${filledPlaceholder('.p-inputtext.p-variant-filled::placeholder')}
.p-inputtext {
    line-height: 1.25rem;
}

.p-inputtext:not(.p-inputtext-sm, .p-inputtext-lg) {
    font-size: 0.875rem;
}

@media (max-width: 47.99rem) {
    .p-inputtext:not(.p-inputtext-sm, .p-inputtext-lg) {
        font-size: 1rem;
    }
}
`
} satisfies InputTextDesignTokens) as InputTextDesignTokens;
