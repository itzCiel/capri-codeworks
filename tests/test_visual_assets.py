import base64
import re
import unittest
from html.parser import HTMLParser
from pathlib import Path

class Images(HTMLParser):
    def __init__(self):
        super().__init__()
        self.images=[]
    def handle_starttag(self, tag, attrs):
        if tag=='img': self.images.append(dict(attrs))

class VisualAssetsTests(unittest.TestCase):
    def test_offline_fonts_and_three_accessible_photographs(self):
        html=(Path(__file__).parent.parent/'index.html').read_text()
        parser=Images(); parser.feed(html)
        self.assertEqual(len(parser.images),3,'The page needs three real photographic images')
        for image in parser.images:
            self.assertTrue(image.get('alt'))
            self.assertGreater(int(image['width']),0)
            self.assertGreater(int(image['height']),0)
            self.assertTrue(image['src'].startswith('data:image/jpeg;base64,'))
            self.assertEqual(base64.b64decode(image['src'].split(',',1)[1])[:2],b'\xff\xd8')
        fonts=re.findall(r'url\(data:font/woff2;base64,([A-Za-z0-9+/=]+)\)',html)
        self.assertEqual(len(fonts),3,'Three bundled WOFF2 font faces required')
        for data in fonts: self.assertEqual(base64.b64decode(data)[:4],b'wOF2')
        self.assertIn('font-src data:',html)
        self.assertIn('img-src data:',html)
        self.assertIn('Manrope',html)
        self.assertIn('Bricolage Grotesque',html)
        self.assertIn('DM Serif Display',html)
        self.assertIn('Photography is illustrative',html)
        self.assertIn('fictional brands, not client projects',html)

if __name__=='__main__': unittest.main()
