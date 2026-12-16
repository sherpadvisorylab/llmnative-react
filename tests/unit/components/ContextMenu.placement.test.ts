import { describe, expect, it } from 'vitest';
import { menuPlacement } from '../../../src/components/ui/fields/ContextMenu';

describe('ContextMenu: where the menu opens (CR-168)', () => {
    it('under the line of the trigger when there is room', () => {
        expect(menuPlacement({ top: 100, left: 40, lineHeight: 20 }, 280, 800)).toEqual({ top: 100, left: 40, maxHeight: 280 });
    });

    it('above the line when the room under is short and there is more above (a composer at the bottom)', () => {
        // The line of "/" goes from 680 to 700, the window is 760 high: 52px under, 672px above.
        expect(menuPlacement({ top: 700, left: 40, lineHeight: 20 }, 280, 760)).toEqual({ bottom: 80, left: 40, maxHeight: 280 });
    });

    it('never taller than the room it has', () => {
        expect(menuPlacement({ top: 150, left: 0, lineHeight: 20 }, 280, 300)).toEqual({ top: 150, left: 0, maxHeight: 142 });
        expect(menuPlacement({ top: 120, left: 0, lineHeight: 20 }, 280, 140)).toEqual({ bottom: 40, left: 0, maxHeight: 92 });
    });
});
