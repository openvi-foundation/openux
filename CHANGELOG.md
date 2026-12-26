# Changelog

All notable changes to OpenUXKit are documented in this file. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

OpenUXKit forked from [PrimeUIX](https://github.com/primefaces/primeuix). Pre-fork history lives in the upstream repository.

Each `@openuxkit/*` package is versioned and released on its own, so every entry names the package it belongs to.

## [Unreleased]

### Fixed

- `@openuxkit/styles` and `@openuxkit/themes`: Button, Checkbox, RadioButton, ToggleButton, and ToggleSwitch no longer retain hover highlighting after a tap on touch devices. ([#10](https://github.com/openvi-foundation/openux/issues/10))

## [@openuxkit/utils 1.0.2] - 2026-12-15

### Fixed

- `isEmpty()` is fast on large arrays. An array with a length but no items, such as `new Array(3)`, is no longer empty. ([openvue#297](https://github.com/openvi-foundation/openvue/issues/297))

## [@openuxkit/themes 1.4.1] - 2026-12-02

Nide preset only.

### Changed

- Focused text and select fields have one 1px line, `{surface.900}` in light mode and `{surface.200}` in dark mode, instead of a 3px ring. In forced colors mode they show a 2px outline.
- The focus ring on other components, such as Button and Tabs, is a solid 2px line, `{surface.500}` in light mode and `{surface.400}` in dark mode, instead of a translucent 3px ring (4px on the Slider handle). It sits against the edge of the component and keeps at least 3:1 against the page and against selected DataTable and TreeTable rows and Tree nodes. The close button of a contrast Toast uses the other scheme's color, because its card is inverted.
- Checkbox, RadioButton and the selected Paginator page show focus as a single 2px line. It uses the field focus color on an unchecked Checkbox or RadioButton, and the ring color on a checked RadioButton and the selected page. A checked Checkbox has the 2px ring.
- DataTable and TreeTable rows and sortable headers, and Tree nodes, show focus as a 1px line inside the edge, in the field focus color.
- The light focus ring color is now set in `semantic.focusRing.color`, and the dark one in `semantic.colorScheme.dark.focusRing.color`. An override in `semantic.colorScheme.light.focusRing` still works.

### Fixed

- An unchecked ToggleSwitch uses the field focus color for its ring, so the ring no longer blends into the track.

## [@openuxkit/themes 1.4.0] - 2026-12-01

Nide preset only.

### Changed

- Tabs have a larger gap between the tab list and the panel (14px instead of 8px). They still add no outer spacing, so they line up with the content around them. In a container without padding, add the spacing to Tabs itself, e.g. `<Tabs class="p-4">`.
- Checkbox and RadioButton have a stronger border when unchecked (at least 3:1), and the empty part of the Slider is easier to see.
- Dark mode: Dialog, ConfirmDialog and Drawer sit on `{surface.900}` instead of `{surface.950}`, and the danger Button, Badge and Tag use `{red.600}`.
- A standalone Paginator, Stepper panels, the Fieldset legend and Divider content no longer paint a background. A Paginator inside DataTable, TreeTable or DataView keeps its background. A custom `paginator.background` now only applies to a standalone Paginator.
- Image has rounded corners, and ImageCompare has a larger, clearer handle.

### Fixed

- The sliding background in Tabs no longer covers the active tab's label on keyboard focus.
- The scroll buttons in Tabs are no longer covered by the tabs, which also took their clicks. The previous button was covered all the time, and both were covered on keyboard focus.
- Inactive Tabs, ToggleButton and SelectButton labels in light mode went from 4.35:1 to 7.17:1 contrast.
- ToggleButton and SelectButton follow their `size`: 32, 36 and 40px, like Button. They were always 36px.
- The light error InlineMessage text fell to 4.47:1 contrast. It now uses `{red.700}`, like Message.
- Success, info, warn, help and danger Buttons use the same focus ring as the other buttons (at least 3:1). Their tinted rings were as low as 1.26:1 in light mode and 2:1 in dark mode.
- The focus ring on the close button of a contrast Toast was invisible (1:1) in both schemes.
- An unchecked ToggleSwitch in light mode went from 1.26:1 to 3.4:1, both for the track on a white page and for the handle on the track.
- `nideBrand()` uses the 700 shade in light mode when white text on 600 is below 4.5:1, for example with emerald, green, orange or amber. Other colours, such as indigo and blue, are unchanged, and so is dark mode.
- Filled MultiSelect, TreeSelect, CascadeSelect, Textarea, AutoComplete (multiple) and InputChips placeholders in light mode went from 4.35:1 to 6.42:1, like InputText and Select.
- A disabled filled Select shows its placeholder in the disabled colour again.
- Light outlined and text Buttons keep their label at 4.5:1 or more on hover. Danger uses `{red.700}` (it was 4.41:1). With `nideBrand()`, the label is one shade darker and the hover and pressed backgrounds are lighter (hover was as low as 3.91:1).
- Light outlined and text info Buttons use `{blue.700}`, so their label also stays above 4.5:1 when pressed (it was 4.24:1).

## [@openuxkit/themes 1.3.1] - 2026-11-26

Nide preset only.

### Fixed

- The light error Message text fell to 4.47:1 contrast on its new tinted background. It now uses `{red.700}` (5.97:1).

## [@openuxkit/themes 1.3.0] - 2026-11-24

Nide preset only. Other presets are unchanged.

### Added

- `nideBrand(color)` in `@openuxkit/themes/nide` builds Nide with a brand colour as primary, e.g. `nideBrand('indigo')`.
- Tabs: the active tab background slides between tabs.
- Small animations for Checkbox, ToggleSwitch and Slider, and faster overlay open/close. All respect `prefers-reduced-motion`.

### Changed

- Darker focus ring that meets 3:1 contrast.
- 14px text in components that were still at 16px, such as Card, Panel, Dialog, Tree and Chip.
- Clearer checkbox and radio borders, hover borders on form fields, tinted messages.
- Smaller Chip, better title line height, and a lighter look for ColorPicker, BlockUI, Dock, FileUpload, OrderList and PickList.
- Stepper and Steps show completed steps; Terminal uses a monospace font; Inplace text has a dashed underline.
- Options, menu items and table rows react to hover without delay.
- Components Nide does not override fall back to Aura.

### Fixed

- DataTable hover was invisible on striped rows.
- All Toast types looked the same.
- The selected option looked the same as the hovered one in Listbox, Select and Tree.
- Danger Button and Tag changed colour with the background in dark mode.
- AvatarGroup cut off initials.
- ToggleSwitch height, ProgressBar height without a label, filled placeholder contrast, DatePicker weekday size, and Slider hover looking like focus.

## [@openuxkit/themes 1.2.0 and @openuxkit/mcp 1.1.0] - 2026-10-29

### Added

- `@openuxkit/themes`: Nide, a fifth preset built on Aura's tokens. A neutral palette with a near-black primary (near-white in dark mode), hairline borders, soft 3px focus rings, segmented Tabs and SelectButton, card-style toasts and bordered messages. Controls are compact: 14px text in 36px buttons and fields at a 16px root. Import it from `@openuxkit/themes/nide`, or load `umd/nide.js` as `OpenUXKit.Themes.Nide`. It moves here from OpenVue, which re-exports it from `@openvue/themes/nide`.

### Changed

- `@openuxkit/mcp` now depends on zod 4 (`^4.6.7`) and `@modelcontextprotocol/sdk` `^1.32.2`. zod 3 has no fix for [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5), and SDK releases before 1.32 carry several high advisories. Tools you add with `registerTool` to the server `createPrimeMcpServer` returns need zod 4 schemas.

## [@openuxkit/utils 1.0.1] - 2026-10-05

### Fixed

- `ZIndex.set()` releases an element's previous z-index before assigning a new one. Calling `set()` again on an element that already had a z-index, as `Toast` in OpenVue does for every new message, left the old value behind in the internal stack. Every overlapping toast pushed all later auto z-index values up by one, and a single leftover value lifted every overlay, dropdown and menu opened afterwards by about 1000 (a `Select` overlay went from 1001 to 2106) until the page was reloaded. Stacking order is unchanged: a re-set element still lands on top, so a toast fired from an open dialog still renders above it. Contributed by [@floriegl](https://github.com/floriegl). ([#3](https://github.com/openvi-foundation/openux/pull/3), [openvue#659](https://github.com/openvi-foundation/openvue/issues/659))

## [@openuxkit/styles 1.1.0 and @openuxkit/themes 1.1.0] - 2026-09-06

### Added

- `TreeTable` filtering styles, so OpenVue's `TreeTable` can offer the same filter row and filter menu as `DataTable`. `@openuxkit/styles` adds the CSS for the inline filter, the filter menu overlay, constraint list, operator dropdown, rule list and the add/remove rule and button bar actions.
- A `treetable.filter` token section in every preset (Aura, Lara, Material and Nora) in `@openuxkit/themes`, covering the inline gap, the select and popover overlays, rule borders and constraint list items, with matching TypeScript types. The values are derived from the existing overlay and list tokens, so the filter UI follows a theme's current look without extra configuration.

## [@openuxkit/styles 1.0.2] - 2026-09-02

### Fixed

- `Toast` no longer nudges the messages under it in the last frame of a dismissal. A leaving message collapsed its height and margin but kept its border width, so the rest of the stack shifted by a couple of pixels as it vanished. The border now collapses with everything else, and the leave animation holds its final frame.

## [@openuxkit/styles 1.0.1] - 2026-08-23

### Fixed

- `Toast` and `Image` apply their backdrop blur in Safari and other WebKit browsers, which still need the `-webkit-backdrop-filter` prefix. The surface behind a toast and the toolbar over an image preview were rendering unblurred there. Contributed by [@dekitriv](https://github.com/dekitriv).

## [1.0.0] - 2026-08-17

The first stable release of every `@openuxkit/*` package: `forms`, `headless`, `locale`, `mcp`, `motion`, `styled`, `styles`, `themes` and `utils`. From here each package follows semantic versioning on its own.

### Changed

- Packages that depend on each other now require `^1.0.0` of one another instead of the alpha.

### Fixed

- `@openuxkit/themes`: the `tokens` entry point declared its types as `./tokens/index.d.ts`, a file the package does not ship. It now points to `./tokens/index.d.mts`, so TypeScript resolves types for `@openuxkit/themes/tokens`.

## [0.0.1-alpha.1] - 2026-07-26

The first release under the `@openuxkit` npm scope, published for every package.

### Changed

- Forked from PrimeUIX `main` at commit [`b9467bc`](https://github.com/openvi-foundation/openux/commit/b9467bc). At that point the packages were at: `@primeuix/styles` and `@primeuix/themes` 2.0.3, `@primeuix/styled` 0.7.4, `@primeuix/utils` 0.6.4, `@primeuix/mcp` 1.0.1, `@primeuix/forms` 0.1.0, `@primeuix/motion` 0.0.11, `@primeuix/locale` 0.0.2 and `@primeuix/headless` 0.0.0-alpha.1.
- Every package is renamed from `@primeuix/*` to `@openuxkit/*`, and the packages import each other under the new names. To move a project over, replace `@primeuix/` with `@openuxkit/` in your dependencies and imports. The code is otherwise unchanged from upstream.
- Each package carries the OpenVi Foundation copyright next to PrimeTek's in its `LICENSE`, and the repository adds a `NOTICE` file describing the fork. The license stays MIT.
