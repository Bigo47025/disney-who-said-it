const puppeteer = require("puppeteer-core");
const base = process.argv[2] || "http://127.0.0.1:8942/";
(async () => {
  const b = await puppeteer.launch({
    executablePath: process.env.CHROME || "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu"]
  });
  const errors = [];
  async function run(w, h, label) {
    const p = await b.newPage();
    p.on("pageerror", (e) => errors.push(label + " pageerror " + e));
    p.on("console", (msg) => { if (msg.type() === "error") errors.push(label + " console " + msg.text()); });
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
    const res = await p.goto(base, { waitUntil: "networkidle0", timeout: 45000 });
    if (!res || (res.status() !== 200 && res.status() !== 304)) throw new Error(label + " status " + (res && res.status()));
    await p.click("#start");
    await p.waitForSelector(".choice");
    const count = await p.$$eval(".choice", (els) => els.length);
    if (count !== 3) throw new Error(label + " easy should have 3 choices, got " + count);
    await p.click(".choice");
    await new Promise((r) => setTimeout(r, 200));
    const fb = await p.$eval("#feedback", (el) => el.textContent);
    if (!fb) throw new Error(label + " no feedback");
    await p.click("#next");
    await new Promise((r) => setTimeout(r, 200));
    const progress = await p.$eval("#progress", (el) => el.textContent);
    if (!progress.includes("Question 2")) throw new Error(label + " " + progress);
    await p.close();
    console.log("ok", label, fb);
  }
  await run(390, 844, "phone");
  await run(768, 1024, "tablet");
  await run(1280, 900, "desktop");
  await b.close();
  if (errors.length) { console.error(errors); process.exit(1); }
  console.log("browser checks passed");
})().catch((e) => { console.error(e); process.exit(1); });
