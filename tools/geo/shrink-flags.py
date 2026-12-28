"""Wandelt Flaggen über 9 KB in WebP um und trägt die Dateinamen in app/data/geo-data.js ein. Aufruf im Repo-Ordner."""
import re
import os
from playwright.sync_api import sync_playwright
from PIL import Image
import io
d="app/assets/flags"; big=[f for f in os.listdir(d) if f.endswith(".svg") and os.path.getsize(f"{d}/{f}")>9000]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":480,"height":360})
    for f in big:
        pg.set_content('<body style="margin:0"><img style="width:480px;height:360px;display:block" src="data:image/svg+xml;base64,%s">'%__import__("base64").b64encode(open(f"{d}/{f}","rb").read()).decode()); pg.wait_for_timeout(60)
        Image.open(io.BytesIO(pg.screenshot())).convert("RGB").save(f"{d}/{f[:-4]}.webp",quality=86,method=6); os.remove(f"{d}/{f}")
    b.close()
print(len(big),sum(os.path.getsize(f"{d}/{x}") for x in os.listdir(d))//1024,"KB")
p = "app/data/geo-data.js"; s = open(p, encoding="utf8").read()
s = re.sub(r'"f":"([a-z]{2})(?:\.\w+)?"', lambda m: '"f":"%s.%s"' % (m.group(1), "webp" if os.path.exists("%s/%s.webp" % (d, m.group(1))) else "svg"), s); open(p, "w", encoding="utf8").write(s)
