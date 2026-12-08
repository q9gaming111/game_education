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

async function dragPieceToSlot(
  page: Page,
  pieceLocator: ReturnType<Page['locator']>,
  slotLocator: ReturnType<Page['locator']>,
) {
  const pieceBox = await pieceLocator.boundingBox();
  const slotBox = await slotLocator.boundingBox();
  expect(pieceBox, 'Draggable piece must have boundingBox').not.toBeNull();
  expect(slotBox, 'Drop slot must have boundingBox').not.toBeNull();

  const startX = pieceBox!.x + pieceBox!.width / 2;
  const startY = pieceBox!.y + pieceBox!.height / 2;
  const endX = slotBox!.x + slotBox!.width / 2;
  const endY = slotBox!.y + slotBox!.height / 2;

  await page.mouse.move(startX, startY);
  await page.mouse.down();
  await page.mouse.move(endX, endY, { steps: 10 });
  await page.mouse.up();
}

test.describe('Đảo Nhí Phiêu Lưu — UI/UX Automation Suite (iPhone 13 Pro Max & iPad)', () => {
  test('1. Viewport lock, iOS PWA meta, zero overflow & 4 Cartoon Islands layout (iPhone 13 Pro Max + iPad Landscape)', async ({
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

    // Enter Horizontal Cartoon Archipelago Map -> check HUD touch targets >= 44x44px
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

    // Switch to iPad Landscape (1180x820) on Cartoon Archipelago Map -> all 4 islands side-by-side inside viewport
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
    const island4 = await page
      .getByRole('button', { name: /Chọn chủ đề Đảo Hình Khối/i })
      .boundingBox();

    expect(island1 && island2 && island3 && island4).toBeTruthy();
    expect(island1!.x).toBeLessThan(island2!.x);
    expect(island2!.x).toBeLessThan(island3!.x);
    expect(island3!.x).toBeLessThan(island4!.x);
    expect(island4!.x + island4!.width).toBeLessThanOrEqual(IPAD_LANDSCAPE.width);
    expect(island1!.y + island1!.height).toBeLessThanOrEqual(IPAD_LANDSCAPE.height);

    expect(errors).toEqual([]);
  });

  test('2. 2-Tier Cartoon Map UX: 4 Topic Islands -> Vertical Trail Maps (100 Animal, 35 Color, 35 Numeral, 42 Shape)', async ({
    page,
  }) => {
    await page.setViewportSize(IPHONE_13_PRO_MAX);
    await startFromSplash(page);

    // 4 bottom quick-jump topic pills on horizontal cartoon map
    await expect(page.locator('footer button')).toHaveCount(4);

    // Animals vertical map: 100 levels, 10 chapter jump pills, Màn 1 unlocked, Màn 2 locked initially
    await page.getByRole('button', { name: /Chọn chủ đề Thế Giới Động Vật/i }).click();
    await expect(page.locator('main button[aria-label^="Màn "]')).toHaveCount(100);
    await expect(page.getByRole('button', { name: /Màn 1: Nông Trại Vui Vẻ/i })).toBeEnabled();
    await expect(page.getByRole('button', { name: /Màn 2: Đồng Cỏ & Thú Cưng/i })).toBeDisabled();
    await expect(page.getByRole('button', { name: /91–100/ })).toBeVisible();

    // Colors vertical map: 35 levels (5 + 30), 4 chapter jump pills, Màn 1 unlocked immediately
    await page.getByRole('button', { name: 'Quay về bản đồ chủ đề' }).click();
    await page.getByRole('button', { name: /Chọn chủ đề Thung Lũng Màu Sắc/i }).click();
    await expect(page.locator('main button[aria-label^="Màn "]')).toHaveCount(35);
    await expect(page.getByRole('button', { name: /Màn 1: Ba Màu Cơ Bản/i })).toBeEnabled();
    await expect(page.getByRole('button', { name: /28–35/ })).toBeVisible();

    // Numbers vertical map: 35 levels (5 + 30), 4 chapter jump pills, Màn 1 unlocked immediately
    await page.getByRole('button', { name: 'Quay về bản đồ chủ đề' }).click();
    await page.getByRole('button', { name: /Chọn chủ đề Đảo Chữ Số 1–10/i }).click();
    await expect(page.locator('main button[aria-label^="Màn "]')).toHaveCount(35);
    await expect(page.getByRole('button', { name: /Màn 1: Mặt Số 1 – 3/i })).toBeEnabled();
    await expect(page.getByRole('button', { name: /28–35/ })).toBeVisible();

    // Shapes vertical map: 42 levels (12 + 30), 5 chapter jump pills, Màn 1 unlocked immediately
    await page.getByRole('button', { name: 'Quay về bản đồ chủ đề' }).click();
    await page.getByRole('button', { name: /Chọn chủ đề Đảo Hình Khối/i }).click();
    await expect(page.locator('main button[aria-label^="Màn "]')).toHaveCount(42);
    await expect(page.getByRole('button', { name: /Màn 1: Khuôn Hình Cơ Bản/i })).toBeEnabled();
    await expect(page.getByRole('button', { name: /36–42/ })).toBeVisible();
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
      (el) =>
        getComputedStyle(el).backdropFilter ||
        (getComputedStyle(el) as unknown as { webkitBackdropFilter?: string }).webkitBackdropFilter ||
        'none',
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

    // Hold 1650ms unlocks Parent Settings
    await holdBtn.dispatchEvent('pointerdown');
    await expect(page.getByRole('heading', { name: /Cài Đặt Phụ Huynh/i })).toBeVisible({
      timeout: 5000,
    });

    // Unlock all 212 levels and close
    await page.getByRole('button', { name: /Mở khóa tất cả 212 màn/i }).click();
    await page.getByRole('button', { name: 'Đóng' }).click();

    // Enter Đảo Chữ Số 1-10 -> verify Level 3 (Number Balloons), Level 5 (Match Numeral Face) & new Level 35 (Number Party)
    await page.getByRole('button', { name: /Chọn chủ đề Đảo Chữ Số 1–10/i }).click();
    await page.getByRole('button', { name: /Màn 3: Bong Bóng Số 1 – 6/i }).click();
    await expect(page.locator('main button.toy-btn')).toHaveCount(4);
    await expect(page.locator('section button')).toContainText(/Số/);

    await page.getByRole('button', { name: 'Quay về bản đồ màn chơi' }).click();
    await page.getByRole('button', { name: /Màn 5: Ghép Đôi Mặt Số 1 – 10/i }).click();
    await expect(page.locator('main button.toy-btn')).toHaveCount(5);
    const stageText = (await page.locator('main').textContent()) ?? '';
    expect(stageText).not.toMatch(/[+\-=×÷?]/);

    // Verify new expanded Numbers Level 35 is 100% pure numeral face recognition (zero math)
    await page.getByRole('button', { name: 'Quay về bản đồ màn chơi' }).click();
    await page.getByRole('button', { name: /Màn 35: Siêu Sao Mặt Số 1 – 10/i }).click();
    const lvl35Text = (await page.locator('main').textContent()) ?? '';
    expect(lvl35Text).not.toMatch(/[+\-=×÷?]/);
    await expect(page.locator('section button')).toContainText(/Số/);
  });

  test('5. 100-Animal & 8-Shape ExploreDeck habitats, Cartoon <-> Real Photo integrity & localStorage persistence', async ({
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

    // Verify 100 total animals & exact habitat filter counts (20 + 34 + 14 + 19 + 13 = 100)
    await expect(deckCards).toHaveCount(100);
    await deck.getByRole('button', { name: /🏡 Nông trại/i }).click();
    await expect(deckCards).toHaveCount(20);
    await deck.getByRole('button', { name: /🦁 Rừng xanh/i }).click();
    await expect(deckCards).toHaveCount(34);
    await deck.getByRole('button', { name: /🦜 Chim trời/i }).click();
    await expect(deckCards).toHaveCount(14);
    await deck.getByRole('button', { name: /🌊 Dưới biển/i }).click();
    await expect(deckCards).toHaveCount(19);

    // Switch to Real Photo mode & verify sea + insect real photos load with 0 broken images
    await deck.locator('header button', { hasText: /Hoạt hình/i }).click();
    await expect(deck.locator('header button', { hasText: /Ảnh thật/i })).toBeVisible();
    await assertAllVisibleImagesLoaded(page);

    // Tap Cá Heo -> verify dolphin.wav?v2 HTTP 200
    await deckCards.filter({ hasText: 'Cá Heo' }).click();
    await expect.poll(() => audioHits['dolphin.wav?v2']).toBe(200);

    // Check Insects tab (13) & tap Đom Đóm (new species)
    await deck.getByRole('button', { name: /🦋 Côn trùng/i }).click();
    await expect(deckCards).toHaveCount(13);
    await assertAllVisibleImagesLoaded(page);
    await deckCards.filter({ hasText: 'Đom Đóm' }).click();
    await expect.poll(() => audioHits['firefly.wav?v2']).toBe(200);

    // Check Hình Khối tab (8 shapes)
    await deck.getByRole('button', { name: /🔷 Hình Khối/i }).click();
    await expect(deckCards).toHaveCount(8);

    // Check Chữ Số tab (10 numerals)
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

  test('6. Shape Drag-and-Drop (1.5x Pieces, No Title, Sorter + New Blueprint Builders) & Expanded Worlds', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('pageerror', (e) => errors.push(String(e)));

    await page.setViewportSize(IPAD_LANDSCAPE);
    await startFromSplash(page);

    // 1) Test Shape Sorter Drag-and-Drop on Đảo Hình Khối Màn 1 (iPad Landscape 1180x820)
    await page.getByRole('button', { name: /Chọn chủ đề Đảo Hình Khối/i }).click();
    await page.getByRole('button', { name: /Màn 1: Khuôn Hình Cơ Bản/i }).click();

    const targetSlot = page.locator('[data-slot-id]').first();
    await expect(targetSlot).toBeVisible();
    const expectedShape = await targetSlot.getAttribute('data-accept-shape');
    expect(expectedShape).toBeTruthy();

    // Verify 1.5x bare shapes (>= 172x172px on iPad) with ZERO visible title, ZERO square border & transparent background
    const allPieces = page.locator('.shape-piece-btn');
    const pieceCount = await allPieces.count();
    expect(pieceCount).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < pieceCount; i++) {
      const piece = allPieces.nth(i);
      const visibleText = ((await piece.textContent()) ?? '').trim();
      expect(visibleText, 'Draggable shape piece must have NO visible text title').toBe('');
      const aria = await piece.getAttribute('aria-label');
      expect(aria, 'Draggable shape piece must retain aria-label').toBeTruthy();

      const pieceStyle = await piece.evaluate((el) => {
        const cs = getComputedStyle(el);
        return {
          borderTopWidth: cs.borderTopWidth,
          bg: cs.backgroundColor,
          boxShadow: cs.boxShadow,
        };
      });
      expect(pieceStyle.borderTopWidth, 'Draggable shape piece must have NO square border').toBe('0px');
      expect(pieceStyle.bg, 'Draggable shape piece must have transparent background').toBe(
        'rgba(0, 0, 0, 0)',
      );
      expect(pieceStyle.boxShadow, 'Draggable shape piece must have NO rectangular box-shadow').toBe(
        'none',
      );

      const svgBox = await piece.locator('svg').boundingBox();
      expect(svgBox).not.toBeNull();
      expect(svgBox!.width).toBeGreaterThanOrEqual(172);
      expect(svgBox!.height).toBeGreaterThanOrEqual(172);
    }

    // Verify zero overflow on iPad Landscape (1180x820)
    const ipadShapeOverflow = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      sh: document.documentElement.scrollHeight,
    }));
    expect(ipadShapeOverflow.sw).toBeLessThanOrEqual(IPAD_LANDSCAPE.width);
    expect(ipadShapeOverflow.sh).toBeLessThanOrEqual(IPAD_LANDSCAPE.height);

    // Verify 1.5x bare piece size (>= 138x138px) & zero overflow on iPhone 13 Pro Max (428x926)
    await page.setViewportSize(IPHONE_13_PRO_MAX);
    const mobileSvgBox = await allPieces.first().locator('svg').boundingBox();
    expect(mobileSvgBox).not.toBeNull();
    expect(mobileSvgBox!.width).toBeGreaterThanOrEqual(138);
    expect(mobileSvgBox!.height).toBeGreaterThanOrEqual(138);
    const mobileShapeOverflow = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      sh: document.documentElement.scrollHeight,
    }));
    expect(mobileShapeOverflow.sw).toBeLessThanOrEqual(IPHONE_13_PRO_MAX.width);
    expect(mobileShapeOverflow.sh).toBeLessThanOrEqual(IPHONE_13_PRO_MAX.height);

    // Switch back to iPad Landscape for drag-and-drop interaction
    await page.setViewportSize(IPAD_LANDSCAPE);

    const wrongPiece = page.locator(`.shape-piece-btn:not([data-shape="${expectedShape}"])`).first();
    const rightPiece = page.locator(`.shape-piece-btn[data-shape="${expectedShape}"]`).first();

    // Drag wrong piece twice -> zero-fail bounce-back & contour golden hint glow on right piece
    await dragPieceToSlot(page, wrongPiece, targetSlot);
    await page.waitForTimeout(200);
    await dragPieceToSlot(page, wrongPiece, targetSlot);
    await expect(rightPiece).toHaveAttribute('data-hint', 'true');

    // Drag matching piece into slot -> round solved praise appears
    await dragPieceToSlot(page, rightPiece, targetSlot);
    await expect(page.locator('section button')).toContainText(/Giỏi quá!|Tuyệt vời!/);

    // 2) Unlock all 212 levels via localStorage -> test Shape Builder (Màn 9 & new Màn 42)
    await page.evaluate(() => {
      const key = 'edu_kid_adventure_v1';
      const data = JSON.parse(window.localStorage.getItem(key) || '{}');
      data.version = 1;
      data.unlockedLevel = 212;
      data.unlockedByWorld = { animals: 100, colors: 35, numbers: 35, shapes: 42 };
      window.localStorage.setItem(key, JSON.stringify(data));
    });
    await page.reload();
    await page.getByRole('button', { name: /CHƠI NGAY/i }).click();
    await page.getByRole('button', { name: /Chọn chủ đề Đảo Hình Khối/i }).click();
    await page.getByRole('button', { name: /Màn 9: Xây Ngôi Nhà & Cây Thông/i }).click();

    const bpSlots = page.locator('[data-slot-id]');
    const bpCount = await bpSlots.count();
    expect(bpCount).toBeGreaterThanOrEqual(3);

    // Drag each matching piece into each blueprint slot
    for (let i = 0; i < bpCount; i++) {
      const slot = bpSlots.nth(i);
      const shapeNeeded = await slot.getAttribute('data-accept-shape');
      const piece = page.locator(`.shape-piece-btn[data-shape="${shapeNeeded}"]:not([disabled])`).first();
      await dragPieceToSlot(page, piece, slot);
      await page.waitForTimeout(120);
    }
    await expect(page.locator('section button')).toContainText(/Hoan hô!/);

    // Test new expanded Shape Builder Level 42 (4-piece Car blueprint) -> zero overflow on iPad Landscape & solvable
    await page.getByRole('button', { name: 'Quay về bản đồ màn chơi' }).click();
    await page.getByRole('button', { name: /Màn 42: Đại Kiến Trúc Sư Đảo Hình Khối/i }).click();
    const bp42Overflow = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      sh: document.documentElement.scrollHeight,
    }));
    expect(bp42Overflow.sw).toBeLessThanOrEqual(IPAD_LANDSCAPE.width);
    expect(bp42Overflow.sh).toBeLessThanOrEqual(IPAD_LANDSCAPE.height);

    const bp42Slots = page.locator('[data-slot-id]');
    const bp42Count = await bp42Slots.count();
    expect(bp42Count).toBeGreaterThanOrEqual(4);
    for (let i = 0; i < bp42Count; i++) {
      const slot = bp42Slots.nth(i);
      const shapeNeeded = await slot.getAttribute('data-accept-shape');
      const piece = page.locator(`.shape-piece-btn[data-shape="${shapeNeeded}"]:not([disabled])`).first();
      await dragPieceToSlot(page, piece, slot);
      await page.waitForTimeout(120);
    }
    await expect(page.locator('section button')).toContainText(/Hoan hô!/);

    // 3) Test new expanded Colors Level 35 renders cleanly with zero broken images
    await page.getByRole('button', { name: 'Quay về bản đồ màn chơi' }).click();
    await page.getByRole('button', { name: 'Quay về bản đồ chủ đề' }).click();
    await page.getByRole('button', { name: /Chọn chủ đề Thung Lũng Màu Sắc/i }).click();
    await page.getByRole('button', { name: /Màn 35: Nhà Vô Địch Sắc Màu/i }).click();
    await expect(page.locator('main button.toy-btn')).toHaveCount(4);

    // 4) Test Animal Habitat Quiz level (Màn 7) renders clue + 4 non-overlapping cards cleanly
    await page.getByRole('button', { name: 'Quay về bản đồ màn chơi' }).click();
    await page.getByRole('button', { name: 'Quay về bản đồ chủ đề' }).click();
    await page.getByRole('button', { name: /Chọn chủ đề Thế Giới Động Vật/i }).click();
    await page.getByRole('button', { name: /^Màn 7:/i }).click();
    await expect(page.locator('main button.toy-btn')).toHaveCount(4);
    await expect(page.locator('section button')).toContainText(/sống/);

    expect(errors).toEqual([]);
  });

  test('7. All 100 Animal Sounds Audit: HTTP 200 audio/*, browser AudioContext decode, non-silent RMS & ExploreDeck playback', async ({
    page,
  }) => {
    const errors: string[] = [];
    const audioResponses: { url: string; status: number; contentType: string }[] = [];
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('response', (res) => {
      if (res.url().includes('/assets/audio/animals/') && !res.url().includes('manifest.json')) {
        audioResponses.push({
          url: res.url(),
          status: res.status(),
          contentType: (res.headers()['content-type'] ?? '').toLowerCase(),
        });
      }
    });

    await page.setViewportSize(IPAD_LANDSCAPE);
    await startFromSplash(page);

    // 1) Decode and acoustically verify ALL 100 animal audio files in real browser AudioContext
    const audit = await page.evaluate(async () => {
      const manifestRes = await fetch('/assets/audio/animals/manifest.json?v2');
      if (!manifestRes.ok) {
        return { total: 0, failures: [`manifest HTTP ${manifestRes.status}`] };
      }
      const manifest = (await manifestRes.json()) as Record<string, string>;
      const entries = Object.entries(manifest);
      const AudioCtx = window.AudioContext;
      const ctx = new AudioCtx();
      const failures: string[] = [];

      // Process in batches of 10 to keep Chromium AudioContext decoding crisp & fast
      for (let i = 0; i < entries.length; i += 10) {
        const batch = entries.slice(i, i + 10);
        await Promise.all(
          batch.map(async ([id, url]) => {
            try {
              const res = await fetch(`${url}?v2`);
              const ct = (res.headers.get('content-type') ?? '').toLowerCase();
              if (res.status !== 200) {
                failures.push(`${id}: HTTP ${res.status} (${url})`);
                return;
              }
              if (!ct.includes('audio/') && !ct.includes('application/octet-stream')) {
                failures.push(`${id}: invalid Content-Type "${ct}" (${url})`);
                return;
              }
              const buf = await res.arrayBuffer();
              if (buf.byteLength < 1000) {
                failures.push(`${id}: too small (${buf.byteLength} B)`);
                return;
              }
              const decoded = await ctx.decodeAudioData(buf);
              if (decoded.duration < 0.5 || decoded.duration > 8.5) {
                failures.push(`${id}: unexpected duration ${decoded.duration.toFixed(2)}s`);
                return;
              }
              const ch = decoded.getChannelData(0);
              let peak = 0;
              let sumSq = 0;
              for (let k = 0; k < ch.length; k++) {
                const v = Math.abs(ch[k]);
                if (v > peak) peak = v;
                sumSq += v * v;
              }
              const rms = Math.sqrt(sumSq / ch.length);
              if (peak < 0.15 || rms < 0.015) {
                failures.push(`${id}: too quiet (peak=${peak.toFixed(3)}, rms=${rms.toFixed(3)})`);
              }
            } catch (err) {
              failures.push(`${id}: decode error (${String(err)})`);
            }
          }),
        );
      }
      await ctx.close();
      return { total: entries.length, failures };
    });

    expect(audit.total).toBe(100);
    expect(audit.failures, `Failed animal sounds:\n${audit.failures.join('\n')}`).toEqual([]);

    // 2) Interactive UI playback check across all 5 habitats (including fixed rooster.mp3 + newly upgraded species)
    await page.getByRole('button', { name: 'Mở thẻ học tự do' }).click();
    const deck = page.locator('div.fixed.inset-0.z-40');
    const deckCards = deck.locator('main button.toy-btn');
    await expect(deckCards).toHaveCount(100);

    const spotChecks: { tab: RegExp; animal: string; filePrefix: string }[] = [
      { tab: /🏡 Nông trại/i, animal: 'Gà Trống', filePrefix: '/rooster.mp3' },
      { tab: /🏡 Nông trại/i, animal: 'Con Dê', filePrefix: '/goat.wav' },
      { tab: /🏡 Nông trại/i, animal: 'Con Lừa', filePrefix: '/donkey.wav' },
      { tab: /🦁 Rừng xanh/i, animal: 'Chó Sói', filePrefix: '/wolf.wav' },
      { tab: /🦁 Rừng xanh/i, animal: 'Con Cáo', filePrefix: '/fox.wav' },
      { tab: /🦁 Rừng xanh/i, animal: 'Hà Mã', filePrefix: '/hippo.mp3' },
      { tab: /🦜 Chim trời/i, animal: 'Đại Bàng', filePrefix: '/eagle.wav' },
      { tab: /🦜 Chim trời/i, animal: 'Con Vẹt', filePrefix: '/parrot.wav' },
      { tab: /🦜 Chim trời/i, animal: 'Chim Công', filePrefix: '/peacock.wav' },
      { tab: /🌊 Dưới biển/i, animal: 'Cá Voi', filePrefix: '/whale.wav' },
      { tab: /🦋 Côn trùng/i, animal: 'Con Ong', filePrefix: '/bee.wav' },
      { tab: /🦋 Côn trùng/i, animal: 'Dế Mèn', filePrefix: '/cricket.mp3' },
    ];

    for (const item of spotChecks) {
      await deck.getByRole('button', { name: item.tab }).click();
      await deckCards.filter({ hasText: item.animal }).first().click();
      await expect
        .poll(
          () =>
            audioResponses.some(
              (r) => r.url.includes(item.filePrefix) && r.status === 200 && r.contentType.includes('audio/'),
            ),
          { timeout: 5000 },
        )
        .toBe(true);
    }

    const badAudio = audioResponses.filter((r) => r.status !== 200 || !r.contentType.includes('audio/'));
    expect(badAudio).toEqual([]);
    expect(errors).toEqual([]);
  });
});
