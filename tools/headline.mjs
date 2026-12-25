// How much of the picture is turned-over (silver) sequins, in percent. It reads pixels, because the state in memory can be right while the screen is wrong.
import fs from 'node:fs';
export async function silver(page, path) {
  // Straight from Chrome: Playwright's own screenshot waits for fonts, and one of the cases is a font that never comes.
  const cdp = await page.context().newCDPSession(page), { data: shot } = await cdp.send('Page.captureScreenshot', { format: 'png' });
  await cdp.detach(); if (path) fs.writeFileSync(path, Buffer.from(shot, 'base64'));
  return page.evaluate(async (data) => {
    const img = await createImageBitmap(await (await fetch(data)).blob()), c = new OffscreenCanvas(img.width, img.height), x = c.getContext('2d');
    x.drawImage(img, 0, 0);
    const k = img.width / innerWidth, l = document.querySelector('.pt-label')?.getBoundingClientRect();
    if (l) x.clearRect(l.x * k - 6, l.y * k - 6, l.width * k + 12, l.height * k + 12);
    const px = x.getImageData(0, 0, img.width, img.height).data;
    let n = 0;
    for (let i = 0; i < px.length; i += 4) { const a = px[i], b = px[i + 1], d = px[i + 2]; if (Math.min(a, b, d) > 105 && Math.max(a, b, d) - Math.min(a, b, d) < 42) n++; }
    return +((400 * n) / px.length).toFixed(1);
  }, 'data:image/png;base64,' + shot);
}
