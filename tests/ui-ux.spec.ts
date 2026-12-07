import { expect, test, type Page } from '@playwright/test';

const IPHONE_13_PRO_MAX = { width: 428, height: 926 };
const IPAD_LANDSCAPE = { width: 1180, height: 820 };

async function startFromSplash(page: Page) {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Đảo Nhí Phiêu Lưu' })).toBeVisible();
  await page.getByRole('button', { name: /CHƠI NGAY/i }).click();
  await expect(page.getByRole('heading', { name: 'Bé Muốn Khám Phá Đảo Nào?' })).toBeVisible();
}

async function assertAllVisibleImagesLoaded(page: Page) {
  const broken = await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img')).filter((img) => {
      const rect = img.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    });
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise<void>((res) => {
              img.addEventListener('load', () => res(), { once: true });
              img.addEventListener('error', () => res(), { once: true });
              window.setTimeout(res, 4000);
            }),
      ),
    );
    return imgs
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.getAttribute('src') ?? img.alt);
  });
  expect(broken, `Broken images detected: ${broken.join(', ')}`).toEqual([]);
}

test.describe('Đảo Nhí Phiêu Lưu — UI/UX Automation Suite (iPhone 13 Pro Max & iPad)', () => {
  test('1. Viewport lock, iOS PWA meta, zero overflow & toddler hit-target sizes (iPhone 13 Pro Max + iPad Landscape)', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('pageerror', (e) => errors.push(String(e)));

    await page.setViewportSize(IPHONE_13_PRO_MAX);
    await page.goto('/');

    // iOS Safari PWA & toddler touch safety checks
    const meta = await page.evaluate(() => ({
      viewport: document.querySelector('meta[name="viewport"]')?.getAttribute('content') ?? '',
      appleCapable:
        document.querySelector('meta[name="apple-mobile-web-app-capable"]')?.getAttribute('content') ??
        '',
      userSelect: getComputedStyle(document.body).userSelect,
      touchAction: getComputedStyle(document.body).touchAction,
    }));
    expect(meta.viewport).toContain('user-scalable=no');
    expect(meta.viewport).toContain('viewport-fit=cover');
    expect(meta.appleCapable).toBe('yes');
    expect(meta.userSelect).toBe('none');
    expect(meta.touchAction).toContain('manipulation');

    // Splash screen fit & giant toddler Play CTA
    const playBtn = page.getByRole('button', { name: /CHƠI NGAY/i });
    const playBox = await playBtn.boundingBox();
    expect(playBox).not.toBeNull();
    expect(playBox!.width).toBeGreaterThanOrEqual(240);
    expect(playBox!.height).toBeGreaterThanOrEqual(80);

    const splashOverflow = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      sh: document.documentElement.scrollHeight,
    }));
    expect(splashOverflow.sw).toBeLessThanOrEqual(IPHONE_13_PRO_MAX.width);
    expect(splashOverflow.sh).toBeLessThanOrEqual(IPHONE_13_PRO_MAX.height);

    // Enter Horizontal Topic Map -> check HUD touch targets >= 44x44px
    await playBtn.click();
    await expect(page.getByRole('heading', { name: 'Bé Muốn Khám Phá Đảo Nào?' })).toBeVisible();

    const hudButtons = page.locator('header button');
    const hudCount = await hudButtons.count();
    expect(hudCount).toBeGreaterThanOrEqual(4);
    for (let i = 0; i < hudCount; i++) {
      const box = await hudButtons.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
      expect(box!.x + box!.width).toBeLessThanOrEqual(IPHONE_13_PRO_MAX.width + 1);
    }

    // Enter Vertical Map -> check level island node >= 88x88px and zero horizontal overflow
    await page.getByRole('button', { name: /Chọn chủ đề Thế Giới Động Vật/i }).click();
    const lvl1Node = page.getByRole('button', { name: /Màn 1: Nông Trại Vui Vẻ/i });
    await expect(lvl1Node).toBeVisible();
    const nodeBox = await lvl1Node.boundingBox();
    expect(nodeBox).not.toBeNull();
    expect(nodeBox!.width).toBeGreaterThanOrEqual(88);
    expect(nodeBox!.height).toBeGreaterThanOrEqual(88);

    const mapScrollW = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(mapScrollW).toBeLessThanOrEqual(IPHONE_13_PRO_MAX.width);

    // Enter GameStage -> check 4 giant non-overlapping answer cards & zero overflow
    await lvl1Node.click();
    const answerCards = page.locator('main button.toy-btn');
    await expect(answerCards).toHaveCount(4);

    const cardBoxes = [];
    for (let i = 0; i < 4; i++) {
      const box = await answerCards.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.width).toBeGreaterThanOrEqual(110);
      expect(box!.height).toBeGreaterThanOrEqual(140);
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(IPHONE_13_PRO_MAX.width + 1);
      expect(box!.y + box!.height).toBeLessThanOrEqual(IPHONE_13_PRO_MAX.height + 1);
      cardBoxes.push(box!);
    }

    // Verify no pair of answer cards overlaps
    for (let i = 0; i < cardBoxes.length; i++) {
      for (let j = i + 1; j < cardBoxes.length; j++) {
        const a = cardBoxes[i];
        const b = cardBoxes[j];
        const separated =
          a.x + a.width <= b.x + 1 ||
          b.x + b.width <= a.x + 1 ||
          a.y + a.height <= b.y + 1 ||
          b.y + b.height <= a.y + 1;
        expect(separated, `Answer cards ${i} and ${j} overlap`).toBe(true);
      }
    }

    const stageOverflow = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      sh: document.documentElement.scrollHeight,
    }));
    expect(stageOverflow.sw).toBeLessThanOrEqual(IPHONE_13_PRO_MAX.width);
    expect(stageOverflow.sh).toBeLessThanOrEqual(IPHONE_13_PRO_MAX.height);

    // Switch to iPad Landscape (1180x820) on Horizontal Topic Map -> all 3 islands side-by-side
    await page.getByRole('button', { name: 'Quay về bản đồ màn chơi' }).click();
    await page.getByRole('button', { name: 'Quay về bản đồ chủ đề' }).click();
    await page.setViewportSize(IPAD_LANDSCAPE);

    const island1 = await page
      .getByRole('button', { name: /Chọn chủ đề Thế Giới Động Vật/i })
      .boundingBox();
    const island2 = await page
      .getByRole('button', { name: /Chọn chủ đề Thung Lũng Màu Sắc/i })
      .boundingBox();
    const island3 = await page
      .getByRole('button', { name: /Chọn chủ đề Đảo Chữ Số 1–10/i })
      .boundingBox();

    expect(island1 && island2 && island3).toBeTruthy();
    expect(island1!.x).toBeLessThan(island2!.x);
    expect(island2!.x).toBeLessThan(island3!.x);
    expect(island3!.x + island3!.width).toBeLessThanOrEqual(IPAD_LANDSCAPE.width);
    expect(island1!.y + island1!.height).toBeLessThanOrEqual(IPAD_LANDSCAPE.height);

    expect(errors).toEqual([]);
  });

  test('2. 2-Tier Map UX: Horizontal Topic Map -> Vertical Winding Level Maps (10 Animal, 5 Color, 5 Numeral)', async ({
    page,
  }) => {
    await page.setViewportSize(IPHONE_13_PRO_MAX);
    await startFromSplash(page);

    // 3 bottom topic pills on horizontal hub
    await expect(page.locator('footer button')).toHaveCount(3);

    // Animals vertical map: 10 levels, Màn 1 unlocked, Màn 2..10 locked initially
    await page.getByRole('button', { name: /Chọn chủ đề Thế Giới Động Vật/i }).click();
    await expect(page.locator('main button[aria-label^="Màn "]')).toHaveCount(10);
    await expect(page.getByRole('button', { name: /Màn 1: Nông Trại Vui Vẻ/i })).toBeEnabled();
    await expect(page.getByRole('button', { name: /Màn 2: Đồng Cỏ & Thú Cưng/i })).toBeDisabled();
    await expect(page.locator('main svg path')).toHaveCount(9);

    // Return to Horizontal Map -> Colors vertical map: 5 levels, Màn 1 unlocked immediately
    await page.getByRole('button', { name: 'Quay về bản đồ chủ đề' }).click();
    await page.getByRole('button', { name: /Chọn chủ đề Thung Lũng Màu Sắc/i }).click();
    await expect(page.locator('main button[aria-label^="Màn "]')).toHaveCount(5);
    await expect(page.getByRole('button', { name: /Màn 1: Ba Màu Cơ Bản/i })).toBeEnabled();

    // Return to Horizontal Map -> Numbers vertical map: 5 levels, Màn 1 unlocked immediately
    await page.getByRole('button', { name: 'Quay về bản đồ chủ đề' }).click();
    await page.getByRole('button', { name: /Chọn chủ đề Đảo Chữ Số 1–10/i }).click();
    await expect(page.locator('main button[aria-label^="Màn "]')).toHaveCount(5);
    await expect(page.getByRole('button', { name: /Màn 1: Mặt Số 1 – 3/i })).toBeEnabled();
  });

  test('3. Audio UX Sequencing & Zero-Fail Guidance: animal cry before question, post-answer waits for full audio', async ({
    page,
  }) => {
    await page.setViewportSize(IPHONE_13_PRO_MAX);

    const audioLog: { url: string; status: number; ts: number }[] = [];
    const errors: string[] = [];
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('response', (res) => {
      const url = res.url();
      if (url.includes('/assets/audio/')) {
        audioLog.push({ url, status: res.status(), ts: Date.now() });
      }
    });

    await startFromSplash(page);
    await page.getByRole('button', { name: /Chọn chủ đề Thế Giới Động Vật/i }).click();
    await page.getByRole('button', { name: /Màn 1: Nông Trại Vui Vẻ/i }).click();

    // Wait for both animal sound AND question narrator voice to be requested
    await expect
      .poll(() => audioLog.some((e) => /\/assets\/audio\/voice\/vi\/find_animal_.*\.mp3\?v2/.test(e.url)), {
        timeout: 12_000,
      })
      .toBe(true);

    const animalSoundIdx = audioLog.findIndex((e) =>
      /\/assets\/audio\/animals\/.*\.(mp3|wav)\?v2/.test(e.url),
    );
    const questionVoiceIdx = audioLog.findIndex((e) =>
      /\/assets\/audio\/voice\/vi\/find_animal_.*\.mp3\?v2/.test(e.url),
    );
    expect(animalSoundIdx).toBeGreaterThanOrEqual(0);
    expect(questionVoiceIdx).toBeGreaterThan(animalSoundIdx);

    // Extract target animal name from prompt banner
    const promptBanner = page.locator('section button');
    const promptText = (await promptBanner.textContent())?.trim() ?? '';
    const match = promptText.match(/Bé ơi,\s*(.+?)\s*ở đâu nhỉ\?/);
    expect(match, `Unexpected prompt text: ${promptText}`).not.toBeNull();
    const targetName = match![1].trim();

    const cards = page.locator('main button.toy-btn');
    const wrongCard = cards.filter({ hasNotText: targetName }).first();
    const rightCard = cards.filter({ hasText: targetName }).first();

    // Zero-fail guidance: tap wrong card twice -> golden hint glow appears on right card
    await wrongCard.click();
    await page.waitForTimeout(200);
    await wrongCard.click();
    await expect(rightCard).toHaveClass(/ring-amber-300/);

    // Tap correct card -> measure wait time so round does NOT cut off animal cry + narrator praise
    const tapTime = Date.now();
    await rightCard.click();

    await expect(promptBanner).toContainText(`Đúng rồi! Đây là ${targetName}!`);
    await expect
      .poll(() => audioLog.some((e) => /\/assets\/audio\/voice\/vi\/win_animal_.*\.mp3\?v2/.test(e.url)), {
        timeout: 10_000,
      })
      .toBe(true);

    // Wait for Round 2 prompt to appear after audio finishes
    await expect(promptBanner).toContainText('ở đâu nhỉ?', { timeout: 15_000 });
    const elapsedMs = Date.now() - tapTime;
    expect(elapsedMs).toBeGreaterThanOrEqual(2200);

    // Every audio response must be HTTP 200
    const badAudio = audioLog.filter((e) => e.status !== 200);
    expect(badAudio).toEqual([]);
    expect(errors).toEqual([]);
  });

  test('4. Hold-2s Parent Gate (zero math), zero backdrop-blur popups & Pure Numeral Face Recognition (1-10)', async ({
    page,
  }) => {
    await page.setViewportSize(IPAD_LANDSCAPE);
    await startFromSplash(page);

    // Open Parent Gate modal
    await page.getByRole('button', { name: 'Cài đặt Phụ huynh' }).click();
    await expect(page.getByRole('heading', { name: /Góc Phụ Huynh/i })).toBeVisible();

    // Verify ZERO backdrop-blur lag on popup backdrop
    const modalBackdrop = page.locator('div.fixed.inset-0.z-50').first();
    const backdropFilter = await modalBackdrop.evaluate(
      (el) => getComputedStyle(el).backdropFilter || (getComputedStyle(el) as unknown as { webkitBackdropFilter?: string }).webkitBackdropFilter || 'none',
    );
    expect(backdropFilter).toBe('none');

    // Verify ZERO math equations in Parent Gate
    const modalText = (await modalBackdrop.textContent()) ?? '';
    expect(modalText).not.toMatch(/\d+\s*\+\s*\d+/);

    // Short 250ms accidental toddler tap must NOT unlock
    const holdBtn = modalBackdrop.locator('button', { hasText: /Nhấn & Giữ|Đang mở khóa/i });
    await holdBtn.dispatchEvent('pointerdown');
    await page.waitForTimeout(250);
    await holdBtn.dispatchEvent('pointerup');
    await expect(page.getByRole('heading', { name: /Góc Phụ Huynh/i })).toBeVisible();

    // Hold 1650ms unlocks Parent Settings (after 1500ms button unmounts as Settings view opens)
    await holdBtn.dispatchEvent('pointerdown');
    await expect(page.getByRole('heading', { name: /Cài Đặt Phụ Huynh/i })).toBeVisible({
      timeout: 5000,
    });

    // Unlock all 20 levels and close
    await page.getByRole('button', { name: /Mở khóa tất cả 20 màn/i }).click();
    await page.getByRole('button', { name: 'Đóng' }).click();

    // Enter Đảo Chữ Số 1-10 -> verify Level 3 (Number Balloons) & Level 5 (Match Numeral Face)
    await page.getByRole('button', { name: /Chọn chủ đề Đảo Chữ Số 1–10/i }).click();
    await page.getByRole('button', { name: /Màn 3: Bong Bóng Số 1 – 6/i }).click();
    await expect(page.locator('main button.toy-btn')).toHaveCount(4);
    await expect(page.locator('section button')).toContainText(/Số/);

    await page.getByRole('button', { name: 'Quay về bản đồ màn chơi' }).click();
    await page.getByRole('button', { name: /Màn 5: Ghép Đôi Mặt Số 1 – 10/i }).click();
    // 1 top sample numeral board + 4 numeral choice cards = 5 interactive buttons inside main
    await expect(page.locator('main button.toy-btn')).toHaveCount(5);
    const stageText = (await page.locator('main').textContent()) ?? '';
    expect(stageText).not.toMatch(/[+\-=×÷?]/);
  });

  test('5. 36-Animal ExploreDeck habitats, Cartoon <-> Real Photo asset integrity & localStorage persistence', async ({
    page,
  }) => {
    await page.setViewportSize(IPHONE_13_PRO_MAX);
    const audioHits: Record<string, number> = {};
    page.on('response', (res) => {
      if (res.url().includes('/assets/audio/animals/')) {
        const name = res.url().split('/').pop() ?? res.url();
        audioHits[name] = res.status();
      }
    });

    await startFromSplash(page);
    await page.getByRole('button', { name: 'Mở thẻ học tự do' }).click();
    const deck = page.locator('div.fixed.inset-0.z-40');
    const deckCards = deck.locator('main button.toy-btn');
    await expect(deck.getByRole('heading', { name: /Thẻ Học Tự Do/i })).toBeVisible();

    // Verify 36 total animals & exact habitat filter counts
    await expect(deckCards).toHaveCount(36);
    await deck.getByRole('button', { name: /🏡 Nông trại/i }).click();
    await expect(deckCards).toHaveCount(9);
    await deck.getByRole('button', { name: /🦁 Rừng xanh/i }).click();
    await expect(deckCards).toHaveCount(9);
    await deck.getByRole('button', { name: /🦜 Chim trời/i }).click();
    await expect(deckCards).toHaveCount(4);
    await deck.getByRole('button', { name: /🌊 Dưới biển/i }).click();
    await expect(deckCards).toHaveCount(8);

    // Switch to Real Photo mode & verify sea + insect real photos load with 0 broken images
    await deck.locator('header button', { hasText: /Hoạt hình/i }).click();
    await expect(deck.locator('header button', { hasText: /Ảnh thật/i })).toBeVisible();
    await assertAllVisibleImagesLoaded(page);

    // Tap Cá Heo -> verify updated dolphin.wav?v2 HTTP 200
    await deckCards.filter({ hasText: 'Cá Heo' }).click();
    await expect.poll(() => audioHits['dolphin.wav?v2']).toBe(200);

    // Check Insects tab (6) & tap Ốc Sên
    await deck.getByRole('button', { name: /🦋 Côn trùng/i }).click();
    await expect(deckCards).toHaveCount(6);
    await assertAllVisibleImagesLoaded(page);
    await deckCards.filter({ hasText: 'Ốc Sên' }).click();
    await expect.poll(() => audioHits['snail.wav?v2']).toBe(200);

    // Check Chữ Số tab: 10 clean numeral cards (1..10) with zero counting dots
    await deck.getByRole('button', { name: /🔢 Chữ Số/i }).click();
    await expect(deckCards).toHaveCount(10);

    // Verify localStorage saved visualStyle='real' and persists after reload
    const savedRaw = await page.evaluate(() => window.localStorage.getItem('edu_kid_adventure_v1'));
    expect(savedRaw).not.toBeNull();
    const saved = JSON.parse(savedRaw!);
    expect(saved.settings.visualStyle).toBe('real');

    await page.reload();
    await page.getByRole('button', { name: /CHƠI NGAY/i }).click();
    await expect(page.getByRole('button', { name: 'Đổi kiểu hình ảnh' })).toContainText('Ảnh thật');
  });
});
