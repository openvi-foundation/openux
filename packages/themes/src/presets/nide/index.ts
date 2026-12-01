import { definePreset } from '@openuxkit/styled';
import type { Preset } from '@openuxkit/themes/types';
import type { NideBaseDesignTokens } from './base/index.d';

import aura from '@openuxkit/themes/aura';

import accordion from '@openuxkit/themes/nide/accordion';
import autocomplete from '@openuxkit/themes/nide/autocomplete';
import avatar from '@openuxkit/themes/nide/avatar';
import badge from '@openuxkit/themes/nide/badge';
import base from '@openuxkit/themes/nide/base';
import blockui from '@openuxkit/themes/nide/blockui';
import breadcrumb from '@openuxkit/themes/nide/breadcrumb';
import button from '@openuxkit/themes/nide/button';
import card from '@openuxkit/themes/nide/card';
import carousel from '@openuxkit/themes/nide/carousel';
import cascadeselect from '@openuxkit/themes/nide/cascadeselect';
import checkbox from '@openuxkit/themes/nide/checkbox';
import chip from '@openuxkit/themes/nide/chip';
import colorpicker from '@openuxkit/themes/nide/colorpicker';
import confirmdialog from '@openuxkit/themes/nide/confirmdialog';
import confirmpopup from '@openuxkit/themes/nide/confirmpopup';
import contextmenu from '@openuxkit/themes/nide/contextmenu';
import datatable from '@openuxkit/themes/nide/datatable';
import dataview from '@openuxkit/themes/nide/dataview';
import datepicker from '@openuxkit/themes/nide/datepicker';
import dialog from '@openuxkit/themes/nide/dialog';
import divider from '@openuxkit/themes/nide/divider';
import dock from '@openuxkit/themes/nide/dock';
import drawer from '@openuxkit/themes/nide/drawer';
import editor from '@openuxkit/themes/nide/editor';
import fieldset from '@openuxkit/themes/nide/fieldset';
import fileupload from '@openuxkit/themes/nide/fileupload';
import floatlabel from '@openuxkit/themes/nide/floatlabel';
import galleria from '@openuxkit/themes/nide/galleria';
import iconfield from '@openuxkit/themes/nide/iconfield';
import iftalabel from '@openuxkit/themes/nide/iftalabel';
import image from '@openuxkit/themes/nide/image';
import imagecompare from '@openuxkit/themes/nide/imagecompare';
import inlinemessage from '@openuxkit/themes/nide/inlinemessage';
import inplace from '@openuxkit/themes/nide/inplace';
import inputchips from '@openuxkit/themes/nide/inputchips';
import inputgroup from '@openuxkit/themes/nide/inputgroup';
import inputnumber from '@openuxkit/themes/nide/inputnumber';
import inputotp from '@openuxkit/themes/nide/inputotp';
import inputtext from '@openuxkit/themes/nide/inputtext';
import knob from '@openuxkit/themes/nide/knob';
import listbox from '@openuxkit/themes/nide/listbox';
import megamenu from '@openuxkit/themes/nide/megamenu';
import menu from '@openuxkit/themes/nide/menu';
import menubar from '@openuxkit/themes/nide/menubar';
import message from '@openuxkit/themes/nide/message';
import metergroup from '@openuxkit/themes/nide/metergroup';
import multiselect from '@openuxkit/themes/nide/multiselect';
import orderlist from '@openuxkit/themes/nide/orderlist';
import organizationchart from '@openuxkit/themes/nide/organizationchart';
import overlaybadge from '@openuxkit/themes/nide/overlaybadge';
import paginator from '@openuxkit/themes/nide/paginator';
import panel from '@openuxkit/themes/nide/panel';
import panelmenu from '@openuxkit/themes/nide/panelmenu';
import password from '@openuxkit/themes/nide/password';
import picklist from '@openuxkit/themes/nide/picklist';
import popover from '@openuxkit/themes/nide/popover';
import progressbar from '@openuxkit/themes/nide/progressbar';
import progressspinner from '@openuxkit/themes/nide/progressspinner';
import radiobutton from '@openuxkit/themes/nide/radiobutton';
import rating from '@openuxkit/themes/nide/rating';
import ripple from '@openuxkit/themes/nide/ripple';
import scrollpanel from '@openuxkit/themes/nide/scrollpanel';
import select from '@openuxkit/themes/nide/select';
import selectbutton from '@openuxkit/themes/nide/selectbutton';
import skeleton from '@openuxkit/themes/nide/skeleton';
import slider from '@openuxkit/themes/nide/slider';
import speeddial from '@openuxkit/themes/nide/speeddial';
import splitbutton from '@openuxkit/themes/nide/splitbutton';
import splitter from '@openuxkit/themes/nide/splitter';
import stepper from '@openuxkit/themes/nide/stepper';
import steps from '@openuxkit/themes/nide/steps';
import tabmenu from '@openuxkit/themes/nide/tabmenu';
import tabs from '@openuxkit/themes/nide/tabs';
import tabview from '@openuxkit/themes/nide/tabview';
import tag from '@openuxkit/themes/nide/tag';
import terminal from '@openuxkit/themes/nide/terminal';
import textarea from '@openuxkit/themes/nide/textarea';
import tieredmenu from '@openuxkit/themes/nide/tieredmenu';
import timeline from '@openuxkit/themes/nide/timeline';
import toast from '@openuxkit/themes/nide/toast';
import togglebutton from '@openuxkit/themes/nide/togglebutton';
import toggleswitch from '@openuxkit/themes/nide/toggleswitch';
import toolbar from '@openuxkit/themes/nide/toolbar';
import tooltip from '@openuxkit/themes/nide/tooltip';
import tree from '@openuxkit/themes/nide/tree';
import treeselect from '@openuxkit/themes/nide/treeselect';
import treetable from '@openuxkit/themes/nide/treetable';
import virtualscroller from '@openuxkit/themes/nide/virtualscroller';

const Nide = {
    ...base,
    components: {
        // Any component Nide does not override, including ones added to Aura later, falls back to Aura.
        ...aura.components,
        accordion,
        autocomplete,
        avatar,
        badge,
        blockui,
        breadcrumb,
        button,
        datepicker,
        card,
        carousel,
        cascadeselect,
        checkbox,
        chip,
        colorpicker,
        confirmdialog,
        confirmpopup,
        contextmenu,
        dataview,
        datatable,
        dialog,
        divider,
        dock,
        drawer,
        editor,
        fieldset,
        fileupload,
        iftalabel,
        floatlabel,
        galleria,
        iconfield,
        image,
        imagecompare,
        inlinemessage,
        inplace,
        inputchips,
        inputgroup,
        inputnumber,
        inputotp,
        inputtext,
        knob,
        listbox,
        megamenu,
        menu,
        menubar,
        message,
        metergroup,
        multiselect,
        orderlist,
        organizationchart,
        overlaybadge,
        popover,
        paginator,
        password,
        panel,
        panelmenu,
        picklist,
        progressbar,
        progressspinner,
        radiobutton,
        rating,
        ripple,
        scrollpanel,
        select,
        selectbutton,
        skeleton,
        slider,
        speeddial,
        splitter,
        splitbutton,
        stepper,
        steps,
        tabmenu,
        tabs,
        tabview,
        textarea,
        tieredmenu,
        tag,
        terminal,
        timeline,
        togglebutton,
        toggleswitch,
        tree,
        treeselect,
        treetable,
        toast,
        toolbar,
        tooltip,
        virtualscroller
    }
} satisfies Preset<NideBaseDesignTokens>;

export default Nide;

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

// WCAG contrast of white text on a hex colour.
function whiteContrast(hex: string) {
    const [r, g, b] = [1, 3, 5].map((start) => {
        const channel = parseInt(hex.slice(start, start + 2), 16) / 255;

        return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });

    return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
}

// The first shade from 600 up that keeps white text at 4.5:1. A palette Nide does not ship cannot be
// measured here, so it gets 600.
function brandShade(color: string) {
    const palette = (Nide.primitive as Record<string, Record<number, string> | undefined> | undefined)?.[color];

    return [600, 700].find((shade) => palette?.[shade] && whiteContrast(palette[shade]) >= 4.5) ?? 600;
}

/**
 * Nide with a brand colour as primary, e.g. `nideBrand('indigo')`.
 *
 * Nide maps primary to its 900 shade, which suits the neutral default but turns a brand colour
 * into near-navy. A brand palette gets white text on 600 in light mode, or on 700 where 600 is too
 * light for it (such as emerald or amber), and 400 in dark mode.
 */
export function nideBrand(color: string): Preset<NideBaseDesignTokens> {
    const main = brandShade(color);
    // Outlined and text buttons put the brand colour on a tint of itself, so the label is one shade darker
    // than the filled button and the tints are as light as the severity ones. This keeps it at 4.5:1.
    const tinted = {
        hoverBackground: '{primary.50}',
        activeBackground: '{primary.100}',
        color: '{primary.hover.color}'
    };

    return definePreset<Record<string, unknown>>(Nide, {
        semantic: {
            primary: Object.fromEntries(shades.map((shade) => [shade, `{${color}.${shade}}`])),
            colorScheme: {
                light: {
                    primary: {
                        color: `{primary.${main}}`,
                        contrastColor: '#ffffff',
                        hoverColor: `{primary.${main + 100}}`,
                        activeColor: `{primary.${main + 200}}`
                    }
                },
                dark: {
                    primary: {
                        color: '{primary.400}',
                        contrastColor: '{primary.950}',
                        hoverColor: '{primary.300}',
                        activeColor: '{primary.200}'
                    }
                }
            }
        },
        components: {
            button: {
                colorScheme: {
                    light: {
                        outlined: { primary: tinted },
                        text: { primary: tinted }
                    }
                }
            }
        }
    }) as Preset<NideBaseDesignTokens>;
}
