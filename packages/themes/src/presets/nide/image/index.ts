import { definePreset } from '@openuxkit/styled';
import aura from '@openuxkit/themes/aura/image';
import type { ImageDesignTokens } from '@openuxkit/themes/types/image';

// :where() keeps the specificity low, so a class passed through imageClass can still change the radius.
export default definePreset<Record<string, unknown>>(aura, {
    css: `
:where(.p-image) > img,
.p-image-preview-mask {
    border-radius: dt('border.radius.lg');
}
`
} satisfies ImageDesignTokens) as ImageDesignTokens;
