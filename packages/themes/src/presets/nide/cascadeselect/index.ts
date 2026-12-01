import { definePreset } from '@openuxkit/styled';
import aura from '@openuxkit/themes/aura/cascadeselect';
import { filledPlaceholder } from '../filled';
import { instantHover, overlayMotion } from '../motion';
import type { CascadeSelectDesignTokens } from '@openuxkit/themes/types/cascadeselect';

export default definePreset<Record<string, unknown>>(aura, {
    css: `${overlayMotion}${instantHover('div.p-cascadeselect-option-content')}${filledPlaceholder('.p-cascadeselect.p-variant-filled:not(.p-disabled) .p-cascadeselect-label.p-placeholder')}
.p-cascadeselect-label {
    line-height: 1.25rem;
}

.p-cascadeselect:not(.p-cascadeselect-sm, .p-cascadeselect-lg) .p-cascadeselect-label {
    font-size: 0.875rem;
}

.p-cascadeselect-overlay {
    font-size: 0.875rem;
    line-height: 1.25rem;
}
`
} satisfies CascadeSelectDesignTokens) as CascadeSelectDesignTokens;
