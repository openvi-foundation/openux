import { definePreset } from '@openuxkit/styled';
import aura from '@openuxkit/themes/aura/imagecompare';
import type { ImageCompareDesignTokens } from '@openuxkit/themes/types/imagecompare';

// Aura's 15px handle at 30% white was hard to see and to grab.
export default definePreset<Record<string, unknown>>(aura, {
    handle: {
        size: '28px',
        hoverSize: '32px',
        background: 'rgba(255, 255, 255, 0.9)',
        hoverBackground: '#ffffff'
    }
} satisfies ImageCompareDesignTokens) as ImageCompareDesignTokens;
