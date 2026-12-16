// CR-166: in an app that follows the guide (Tailwind, then `dist/index.css`), the utilities of the app win over the
// framework's, responsive variants included. Builds the CSS of such an app with Tailwind, opens it in Chromium wider
// than `md` and reads the computed style. `node scripts/css/check-layers.mjs [path/to/index.css] [--no-source]`: with
// `--no-source` the app does not scan the framework (`@source`), as an app that skips that line of the guide.
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import tailwind from '@tailwindcss/postcss';
import { chromium } from 'playwright';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const scan = !args.includes('--no-source');
const given = args.find((arg) => !arg.startsWith('--'));
const frameworkCss = resolve(given ?? resolve(root, 'dist/index.css')).replace(/\\/g, '/');
readFileSync(frameworkCss);

// No automatic detection: the app generates only its own classes, and the framework's when it scans its `dist`.
const appCss = `@import "tailwindcss" source(none);
@import "${frameworkCss}";
${scan ? `@source "${dirname(frameworkCss)}";` : ''}
@source inline("overflow-auto md:overflow-hidden md:overflow-visible md:overflow-y-auto p-4 p-2 md:p-8");
`;
const built = await postcss([tailwind({ base: root })]).process(appCss, { from: resolve(root, 'app.css') });

const cases = [
    // The body of a Modal (`overflow-auto`) with the app's `bodyClassName`.
    { name: 'Modal body: overflow-auto md:overflow-hidden', className: 'overflow-auto md:overflow-hidden', property: 'overflow-y', expected: 'hidden' },
    // The menu of a Tab on the left (`md:overflow-visible`) with the app's `menuClassName`.
    { name: 'Tab menu: md:overflow-visible md:overflow-y-auto', className: 'md:overflow-visible md:overflow-y-auto', property: 'overflow-y', expected: 'auto' },
    { name: 'padding: p-4 md:p-8', className: 'p-4 md:p-8', property: 'padding-top', expected: '32px' },
    // An element of the framework with a shorthand and a longhand, the app generating the shorthand only.
    { name: 'framework element: p-4 px-2', className: 'p-4 px-2', property: 'padding-left', expected: '8px' },
];

const browser = await chromium.launch();
let failed = 0;
try {
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    await page.setContent(`<!doctype html><html><head><style>${built.css}</style></head><body>${cases.map((test, index) => `<div id="c${index}" class="${test.className}">x</div>`).join('')}</body></html>`);
    for (const [index, test] of cases.entries()) {
        const value = await page.$eval(`#c${index}`, (element, property) => getComputedStyle(element).getPropertyValue(property), test.property);
        const ok = value === test.expected;
        if (!ok) failed += 1;
        console.log(`${ok ? 'ok  ' : 'FAIL'} ${test.name}: ${test.property} = ${value} (expected ${test.expected})`);
    }
} finally {
    await browser.close();
}
if (failed) {
    console.error(`CR-166: ${failed} case(s) where the framework's CSS wins over the app's.`);
    process.exit(1);
}
