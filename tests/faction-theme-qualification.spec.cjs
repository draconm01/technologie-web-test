'use strict';

const {test, expect} = require('@playwright/test');
const base = process.env.QA_BASE_URL || 'http://127.0.0.1:8765/';

const viewportOnly = process.env.QA_VIEWPORT_ONLY === '1';
for (const theme of ['dark', 'light']) {
  for (const mobile of [false, true]) {
    const touch = mobile && !viewportOnly;
    test.describe(`${theme} ${mobile ? 'mobile' : 'PC'}`, () => {
      test.use({
        viewport:mobile ? {width:412,height:839} : {width:1280,height:800},
        colorScheme:theme, hasTouch:touch, isMobile:touch
      });

      test('faction backgrounds remain distinct on all four screens', async ({page}) => {
        const act = locator => touch ? locator.tap({timeout:8000}) : locator.click({timeout:8000});
        const navigate = async id => {
          await page.goto(base);
          await expect(page.locator('html')).toHaveAttribute('data-theme-effective',theme);
          await act(page.locator(`.home-menu [data-act="${id}"]`));
        };
        const tiles = async (label, selector, selected) => {
          const cards = page.locator(selector);
          await expect(cards).toHaveCount(6);
          const colors = await cards.evaluateAll(entries => entries.map(el => {
            const css = getComputedStyle(el);
            return {background: css.backgroundImage, border: css.borderLeftColor, selected: el.matches('.active, .selected, [aria-pressed="true"], [aria-selected="true"]')};
          }));
          const resting = colors.filter(x => !x.selected);
          expect.soft(resting.length, `${label}: number of resting tiles`).toBe(selected ? 5 : 6);
          expect.soft(new Set(resting.map(x => x.background)).size, `${label}: distinct faction backgrounds at rest`).toBe(resting.length);
          if(selected) {
            const highlighted = colors.filter(x => x.selected);
            expect.soft(highlighted, `${label}: exactly one selected faction`).toHaveLength(1);
            expect.soft(highlighted[0]?.background, `${label}: distinguish selected state`).not.toBe(resting[0]?.background);
            expect.soft(highlighted[0]?.border, `${label}: selection border remains visible`).not.toBe('rgba(0, 0, 0, 0)');
          }
        };
        await navigate('new');
        await act(page.locator('.factions [data-id="spectre"]'));
        await tiles('new game', '.factions .faction', true);
        await act(page.locator('[data-act="opponentmode"][data-mode="manual"]'));
        await act(page.locator('[data-act="opponentpicker"]'));
        await act(page.locator('.opponent-option[data-id="synode"]'));
        await act(page.locator('[data-act="opponentpicker"]'));
        await tiles('opponent', '.opponent-manual .opponent-option', true);
        await navigate('guide');
        await tiles('guide', 'details.tg-faction', false);
        await navigate('codex');
        await act(page.locator('.codex-faction[data-id="biosyn"]'));
        await tiles('encyclopedia', '.codex-factions .codex-faction', true);
      });
    });
  }
}
