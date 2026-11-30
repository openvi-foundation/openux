import type { NideBaseDesignTokens } from '@openuxkit/themes/nide/base';
import type { Preset } from '@openuxkit/themes/types';

/**
 *
 * _Nide Preset_
 *
 * @group presets
 * @module nide
 *
 */
declare const _default: Preset<NideBaseDesignTokens>;
export default _default;

/**
 * Nide with a brand colour as primary, e.g. `nideBrand('indigo')`.
 * Light mode uses white text on the 600 shade, or on 700 where white on 600 is below 4.5:1.
 * Dark mode uses the 400 shade. Palettes that Nide does not ship always use 600 in light mode.
 *
 * @param color Name of a primitive palette, such as `'indigo'` or `'emerald'`.
 */
export declare function nideBrand(color: string): Preset<NideBaseDesignTokens>;
