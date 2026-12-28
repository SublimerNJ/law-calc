// Run with an ego-browser Page and one row from example-checks.json.
// No remote form submission. Only local calculator and preview buttons are used.
export async function checkExamplePair(tab, base, row) {
  const { slug, route, expected } = row;
  await tab.goto(base + route);
  const result = [];
  for (let i = 0; i < 2; i++) {
    const click = async () =>
      tab.evaluate((idx) => {
        const el = document.querySelectorAll('#examples article button')[idx];
        if (!el) throw new Error(location.pathname + ' example missing');
        el.click();
      }, i);
    await click();
    const loaded = (idx) =>
      document
        .querySelector('.calc-panel > [role=status]')
        ?.textContent.includes(document.querySelectorAll('#examples article h4')[idx].textContent);
    try {
      await tab.waitForFunction(loaded, i, { timeout: 1300 });
    } catch {
      await click();
      await tab.waitForFunction(loaded, i, { timeout: 3200 });
    }
    const data = await tab.evaluate((idx) => {
      const box = document.querySelector('.calc-panel'),
        article = document.querySelectorAll('#examples article')[idx];
      const trigger = box.querySelector('[data-calculate]');
      const before = box.innerText.split('\n').slice(1).join('\n');
      const values = Array.from(box.querySelectorAll('input,select,textarea'))
        .filter((x) => !['checkbox', 'radio'].includes(x.type) || x.checked)
        .map((x) =>
          x.type === 'radio' || x.type === 'checkbox' ? x.closest('label')?.innerText.slice(0, 20) : x.value,
        )
        .join(' · ');
      if (trigger) trigger.click();
      return {
        before,
        values,
        automatic: !trigger,
        title: article.querySelector('h4').textContent,
        setup: article.querySelector('p').textContent,
      };
    }, i);
    const { after, overflow } = await tab.evaluate(() => ({
      after: document.querySelector('.calc-panel').innerText,
      overflow: document.documentElement.scrollWidth - innerWidth,
    }));
    const clean = (t) => t.replace(/\s/g, '');
    const match = expected[i],
      count = (t) => clean(t).split(clean(match)).length - 1;
    const ok = count(after) > (data.automatic ? 0 : count(data.before));
    const added = after
      .split('\n')
      .filter((line) => line.trim() && !data.before.includes(line))
      .join(' / ');
    const evidence = (data.automatic ? after : added)
      .split(/\n| \/ /)
      .find((line) => clean(line).includes(clean(match)));
    result.push({
      slug,
      idx: i + 1,
      route,
      title: data.title,
      setup: data.setup,
      values: data.values,
      match,
      ok,
      overflow,
      actual: evidence ?? added.slice(0, 160),
      ...(!ok ? { difference: added.slice(0, 600), before: data.before.slice(-200) } : {}),
    });
  }
  return result;
}
