// Shared CSS for Nide's filled fields. Imported relatively, like motion.ts, so the build inlines it.

// The placeholder on the filled background was 4.35:1 in light mode; a quarter of the text colour lifts it
// to ~6:1 or more in both schemes. Select-like labels must leave out disabled fields in their selector,
// because this rule would otherwise win over the disabled colour.
export const filledPlaceholder = (selector: string) => /*css*/ `
${selector} {
    color: color-mix(in srgb, dt('form.field.placeholder.color'), dt('form.field.color') 25%);
}
`;
