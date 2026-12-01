import { definePreset } from '@openuxkit/styled';
import aura from '@openuxkit/themes/aura/radiobutton';
import type { RadioButtonDesignTokens } from '@openuxkit/themes/types/radiobutton';

export default definePreset<Record<string, unknown>>(aura, {
    root: {
        width: '1.125rem',
        height: '1.125rem',
        checkedBackground: '{form.field.background}',
        checkedHoverBackground: '{form.field.background}',
        // The resting border is already {surface.500}, so an unchecked radio takes the field focus colour.
        // The 1px border and 1px ring make one 2px line.
        focusBorderColor: '{form.field.focus.border.color}',
        focusRing: {
            width: '1px',
            color: '{form.field.focus.border.color}'
        },
        // A checked radio keeps a primary ring, like a checked checkbox is filled with primary.
        checkedBorderColor: '{primary.color}',
        checkedHoverBorderColor: '{primary.hover.color}',
        checkedFocusBorderColor: '{focus.ring.color}',
        sm: {
            width: '1rem',
            height: '1rem'
        },
        lg: {
            width: '1.375rem',
            height: '1.375rem'
        }
    },
    icon: {
        size: '0.625rem',
        checkedColor: '{primary.color}',
        checkedHoverColor: '{primary.color}',
        sm: {
            size: '0.5rem'
        },
        lg: {
            size: '0.75rem'
        }
    },
    css: `
/* Checked, the border and ring are both the shared grey, because the resting border is primary. */
.p-radiobutton-checked:not(.p-disabled):has(.p-radiobutton-input:focus-visible) .p-radiobutton-box {
    outline-color: dt('focus.ring.color');
}
`,
    colorScheme: {
        light: {
            root: {
                borderColor: '{surface.500}',
                hoverBorderColor: '{surface.700}'
            }
        },
        dark: {
            root: {
                borderColor: '{surface.500}',
                hoverBorderColor: '{surface.300}'
            }
        }
    }
} satisfies RadioButtonDesignTokens) as RadioButtonDesignTokens;
