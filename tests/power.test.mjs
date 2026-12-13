// ETER — calculator W ⇄ dBm ⇄ dBW (§10, punctul 05) + traduceri în 8 limbi. Rulare: node tests/power.test.mjs
import {launch, check, summary} from "./_lib.mjs";
const {browser, page, st} = await launch({w: 1100, h: 900});
await page.waitForTimeout(1200);
await page.evaluate(() => document.querySelector('[data-sec="calculatoare"]').click());
const v = id => page.inputValue(id);
await page.fill("#pwW", "100"); check("100 W -> 50 dBm, 20 dBW", await v("#pwDbm") === "50" && await v("#pwDbw") === "20", [await v("#pwDbm"), await v("#pwDbw")]);
await page.fill("#pwW", "1"); check("1 W -> 30 dBm, 0 dBW", await v("#pwDbm") === "30" && await v("#pwDbw") === "0");
await page.fill("#pwDbm", "0"); check("0 dBm -> 0.001 W", await v("#pwW") === "0.001", await v("#pwW"));
await page.fill("#pwDbw", "10"); check("10 dBW -> 10 W, 40 dBm", await v("#pwW") === "10" && await v("#pwDbm") === "40", [await v("#pwW"), await v("#pwDbm")]);
await page.fill("#pwW", "0"); check("0 W: câmpurile derivate se golesc (fără -Infinity)", await v("#pwDbm") === "" && await v("#pwDbw") === "");
await page.fill("#pwW", "-5"); check("W negativ: fără NaN/Infinity", !/NaN|Infinity/.test(await v("#pwDbm")));
await page.fill("#pwDbm", "1e9"); check("dBm uriaș: ignorat (fără Infinity)", !/Infinity/.test(await v("#pwW")), await v("#pwW"));
await page.fill("#pwW", "1e-9"); check("1e-9 W -> -60 dBm", await v("#pwDbm") === "-60", await v("#pwDbm"));
const seen = new Set();
for (const l of ["ro", "en", "fr", "it", "es", "pt", "de", "hu"]) {
  await page.selectOption("#langSel", l); await page.waitForTimeout(250);
  const t = await page.evaluate(() => document.querySelector('label[for="pwW"]').textContent); seen.add(t);
  check(l + ": eticheta «" + t + "» " + (l === "ro" ? "(sursă)" : "tradusă"), l === "ro" ? /^Putere/.test(t) : !/^Putere \(W\)$/.test(t) || l === "ro", t);
}
check("8 variante de etichetă distincte (≥6)", seen.size >= 6, [...seen]);
check("fără erori JS", st.errs.length === 0, st.errs);
await browser.close(); summary();
