// CR-166: the utilities of the framework in a sublayer of `utilities` (`utilities.llmnative`).
//
// An app imports Tailwind and then `dist/index.css`: the utilities of both are in the layer `utilities`, with the same
// specificity, so the later ones (the framework's) won over the app's, even over its responsive variants on the same
// element (`overflow-auto md:overflow-hidden`). In a cascade layer the rules written in the layer itself win over
// those of its sublayers, whatever their order: nested, the framework's utilities lose to every utility of the app and
// still win over the framework's base and components. An app without Tailwind of its own sees no difference.

const SUBLAYER = 'llmnative';

/** The index of the `}` closing the block opened at `open` (a `{`), skipping strings and comments; -1 if none. */
function closingBrace(css, open) {
    let depth = 0;
    for (let index = open; index < css.length; index += 1) {
        const char = css[index];
        if (char === '"' || char === "'") {
            index += 1;
            while (index < css.length && css[index] !== char) index += css[index] === '\\' ? 2 : 1;
        } else if (char === '/' && css[index + 1] === '*') {
            const end = css.indexOf('*/', index + 2);
            if (end === -1) return -1;
            index = end + 1;
        } else if (char === '{') {
            depth += 1;
        } else if (char === '}') {
            depth -= 1;
            if (depth === 0) return index;
        }
    }
    return -1;
}

/** Every top-level `@layer utilities { … }` block of `css`, its content in `@layer llmnative { … }`. */
export function nestUtilitiesLayer(css) {
    let out = '';
    let index = 0;
    let depth = 0;
    const head = /@layer\s+utilities\s*\{/y;
    while (index < css.length) {
        const char = css[index];
        if (char === '"' || char === "'") {
            const start = index;
            index += 1;
            while (index < css.length && css[index] !== char) index += css[index] === '\\' ? 2 : 1;
            out += css.slice(start, index + 1);
            index += 1;
            continue;
        }
        if (char === '/' && css[index + 1] === '*') {
            const end = css.indexOf('*/', index + 2);
            const stop = end === -1 ? css.length : end + 2;
            out += css.slice(index, stop);
            index = stop;
            continue;
        }
        if (depth === 0 && char === '@') {
            head.lastIndex = index;
            const match = head.exec(css);
            if (match) {
                const open = index + match[0].length - 1;
                const close = closingBrace(css, open);
                if (close === -1) throw new Error('CR-166: an @layer utilities block is not closed');
                out += `@layer utilities{@layer ${SUBLAYER}{${css.slice(open + 1, close)}}}`;
                index = close + 1;
                continue;
            }
        }
        if (char === '{') depth += 1;
        if (char === '}') depth -= 1;
        out += char;
        index += 1;
    }
    return out;
}

/** The Vite plugin of the build of the library: the CSS it emits with the utilities nested. */
export function nestUtilitiesLayerPlugin() {
    return {
        name: 'llmnative:nest-utilities-layer',
        enforce: 'post',
        generateBundle(_options, bundle) {
            for (const file of Object.values(bundle)) {
                if (file.type !== 'asset' || !file.fileName.endsWith('.css')) continue;
                const css = typeof file.source === 'string' ? file.source : new TextDecoder().decode(file.source);
                file.source = nestUtilitiesLayer(css);
            }
        },
    };
}
