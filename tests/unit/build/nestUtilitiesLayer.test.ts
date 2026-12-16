import { describe, expect, it } from 'vitest';
// @ts-expect-error a plain module of the build, without types
import { nestUtilitiesLayer } from '../../../scripts/css/nestUtilitiesLayer.mjs';

// CR-166: the utilities of the framework in `utilities.llmnative`, so the app's always win over them.
describe('nestUtilitiesLayer (CR-166)', () => {
    it('nests every top-level utilities layer, and only that', () => {
        const css = '@layer theme{:root{--a:1}}@layer utilities{.p-4{padding:1rem}@media (width>=48rem){.md\\:p-8{padding:2rem}}}.badge{color:red}';
        expect(nestUtilitiesLayer(css)).toBe('@layer theme{:root{--a:1}}@layer utilities{@layer llmnative{.p-4{padding:1rem}@media (width>=48rem){.md\\:p-8{padding:2rem}}}}.badge{color:red}');
    });

    it('keeps braces inside strings and comments, and a spaced head', () => {
        const css = '/* @layer utilities { */@layer utilities {\n.a::after{content:"}{"}\n}';
        expect(nestUtilitiesLayer(css)).toBe('/* @layer utilities { */@layer utilities{@layer llmnative{\n.a::after{content:"}{"}\n}}');
    });

    it('leaves a utilities layer nested in another block as it is', () => {
        const css = '@supports (display:grid){@layer utilities{.g{display:grid}}}';
        expect(nestUtilitiesLayer(css)).toBe(css);
    });

    it('fails on a block left open', () => {
        expect(() => nestUtilitiesLayer('@layer utilities{.a{color:red}')).toThrow(/not closed/);
    });
});
