import { definePreset } from '@openuxkit/styled';
import aura from '@openuxkit/themes/aura/treetable';
import { instantHover, overlayMotion } from '../motion';
import type { TreeTableDesignTokens } from '@openuxkit/themes/types/treetable';

export default definePreset<Record<string, unknown>>(aura, {
    css: `${overlayMotion}${instantHover('.p-treetable .p-treetable-tbody > tr, th.p-treetable-header-cell, .p-treetable thead.p-treetable-thead > tr > th')}
.p-treetable {
    font-size: 0.875rem;
    line-height: 1.25rem;
}
`,
    headerCell: {
        selectedBackground: '{content.background}',
        selectedColor: '{text.color}',
        padding: '0.625rem 0.5rem',
        focusRing: {
            width: '1px',
            color: '{form.field.focus.border.color}'
        }
    },
    // A 1px line fits inside the row, so it is not clipped, and it stays clear on a selected row.
    row: {
        focusRing: {
            width: '1px',
            color: '{form.field.focus.border.color}'
        }
    },
    columnTitle: {
        fontWeight: '500'
    },
    bodyCell: {
        padding: '0.5rem'
    },
    footerCell: {
        padding: '0.5rem'
    },
    columnFooter: {
        fontWeight: '500'
    },
    header: {
        padding: '0.75rem'
    },
    footer: {
        padding: '0.75rem'
    },
    nodeToggleButton: {
        borderRadius: '{border.radius.sm}',
        size: '1.5rem'
    },
    colorScheme: {
        light: {
            root: {
                borderColor: '{content.border.color}'
            },
            row: {
                hoverBackground: '{surface.100}',
                selectedBackground: 'color-mix(in srgb, {surface.200}, {surface.100})'
            },
            bodyCell: {
                selectedBorderColor: '{content.border.color}'
            }
        },
        dark: {
            root: {
                borderColor: '{content.border.color}'
            },
            row: {
                hoverBackground: '{surface.800}',
                selectedBackground: 'color-mix(in srgb, {surface.800}, {surface.700})'
            },
            bodyCell: {
                selectedBorderColor: '{content.border.color}'
            }
        }
    }
} satisfies TreeTableDesignTokens) as TreeTableDesignTokens;
