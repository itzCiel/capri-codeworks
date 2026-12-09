"""Build index.html from src/. Run: python3 build.py
Embeds fonts, the three study screenshots, CSS and JS so the page works offline under the strict CSP."""
import base64, html, json
from pathlib import Path
root = Path(__file__).parent
src = root / 'src'
def b64(path, mime): return f'data:{mime};base64,' + base64.b64encode((root / path).read_bytes()).decode()
css = (src/'styles.css').read_text()
css = (css.replace('{{FONT_BRICOLAGE}}', b64('assets/bricolage-grotesque-latin.woff2','font/woff2'))
          .replace('{{FONT_MANROPE}}', b64('assets/manrope-latin.woff2','font/woff2'))
          .replace('{{FONT_DMSERIF}}', b64('assets/dm-serif-display-italic-latin.woff2','font/woff2')))
studies = json.loads((src/'studies.json').read_text())
cards = []
for i, s in enumerate(studies, 1):
    cards.append(
f'''<figure class="study-card" data-title="{html.escape(s['title'])}"><button class="study-open" type="button" data-study="{s['id']}" aria-haspopup="dialog" aria-controls="study-dialog" aria-label="View {html.escape(s['title'])} design study"><span class="study-counter" aria-hidden="true">0{i} / CONCEPT</span><img src="{b64('studies/'+s['id']+'.jpg','image/jpeg')}" width="1120" height="760" alt="{html.escape(s['alt'])}" decoding="async" loading="lazy"><span class="study-view">Explore concept <span aria-hidden="true">↗</span></span></button><figcaption><strong>{html.escape(s['title'])}</strong><span>{html.escape(s['tag'])}</span></figcaption></figure>''')
page = (src/'index.template.html').read_text()
page = page.replace('{{STYLES}}', css).replace('{{STUDIES}}', '\n    '.join(cards)).replace('{{SCRIPT}}', (src/'app.js').read_text())
(root/'index.html').write_text(page)
print('Built index.html', round(len(page)/1024), 'KB')
