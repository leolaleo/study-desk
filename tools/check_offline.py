"""Switches the network off, opens the desk from the folder, and tries every engine once.

    pip install playwright && playwright install chromium
    python tools/check_offline.py
"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

PAGE = (Path(__file__).resolve().parent.parent / "index.html").as_uri()

TRIES = {
    "Lessons and games": ("[LESSONS.length, GAMES.length]", lambda r: r[0] > 2000 and r[1] > 30),
    "Python, pandas, scikit-learn": (
        """async () => (await Py.run(`import pandas as pd
from sklearn.linear_model import LinearRegression
d = pd.DataFrame({"x": [1, 2, 3], "y": [2, 4, 6]})
print(LinearRegression().fit(d[["x"]], d.y).coef_.round(2))`)).out""", lambda r: "2." in r),
    "SQL": ("async () => (await runSQL('select count(*) from customers'))[0].values[0][0]", lambda r: r > 0),
    "R": ("async () => (await Rlang.run('mean(c(1, 2, 6))')).out", lambda r: "3" in r),
    "Teacher finds a lesson": ("offline('what is overfitting').text", lambda r: "overfitting" in r.lower()),
    "Voice": (
        """async () => { await VPack.has(); const v = voiceList().find(v => v.b);
        const w = await Mouth.make(v.b, {s: 'Hello. Time to study.', pitch: 1, rate: 1}); return w.wave.length / w.rate; }""", lambda r: r > .5),
    "Small language model": ("async () => (await LLM.run({engine: 'small', prompt: 'Say hello.', max: 12})).text", lambda r: len(r) > 1),
}

bad, asked = 0, []
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_context(offline=True).new_page()
    page.set_default_timeout(300_000)
    # the desk looks for Ollama on this computer. Everything else that starts with http would be the internet
    page.on("request", lambda r: asked.append(r.url) if r.url.startswith(("http", "ws")) and "//localhost" not in r.url else None)
    page.goto(PAGE)
    page.wait_for_function("window.LESSONS || typeof LESSONS !== 'undefined'")
    print("Network:", "on" if page.evaluate("navigator.onLine") else "off")
    for name, (code, good) in TRIES.items():
        try:
            r = page.evaluate(code)
            ok = good(r)
        except Exception as e:
            r, ok = str(e).splitlines()[0], False
        bad += not ok
        print("ok  " if ok else "FAIL", name, "->", str(r).strip()[:70].replace("\n", " "))
    browser.close()
print("Requests to the internet:", len(asked), *asked[:5])
print("All good." if not bad and not asked else "Not good.")
sys.exit(bool(bad or asked))
