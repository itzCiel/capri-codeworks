import unittest
from pathlib import Path
from html.parser import HTMLParser

class Audit(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.remote = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.add(attrs['id'])
        if tag == 'a':
            self.links.append(attrs.get('href', ''))
        for key in ('src', 'action'):
            if key in attrs and attrs[key] and not (key == 'src' and attrs[key].startswith('data:image/jpeg;base64,')):
                self.remote.append(attrs[key])

class WebsiteTests(unittest.TestCase):
    def test_confirmed_brand_is_used_without_claiming_registration(self):
        html = (Path(__file__).parent.parent/'index.html').read_text()
        self.assertIn('<title>Capri CodeWorks', html)
        self.assertIn('aria-label="Capri CodeWorks — home"', html)
        self.assertIn('<span>Capri CodeWorks<small>', html)
        self.assertIn('class="footer-brand">Capri CodeWorks<span', html)
        self.assertNotIn('Studio name &amp; contact connection to follow', html)
        self.assertIn('business/trademark checks pending', html)

    def test_form_cannot_submit_even_without_javascript(self):
        html = (Path(__file__).parent.parent/'index.html').read_text()
        self.assertIn("form-action 'none'", html)
        self.assertIn('.brief-form{display:none!important}', html)

    def test_complete_page_has_no_live_contact_or_remote_dependency(self):
        page = (Path(__file__).parent.parent/'index.html')
        self.assertTrue(page.exists(), 'Business website has not been built yet')
        html = page.read_text()
        parser = Audit()
        parser.feed(html)
        self.assertTrue({'main', 'services', 'demo', 'process', 'questions', 'project'}.issubset(parser.ids))
        self.assertFalse(parser.remote)
        self.assertTrue(all(link.startswith('#') and link[1:] in parser.ids for link in parser.links))
        self.assertNotIn('mailto:', html.replace('mailto:capricodeworks@gmail.com', ''))
        self.assertIn('capricodeworks@gmail.com', html)
        self.assertNotIn('localStorage', html)
        self.assertIn('Nothing is sent', html)
        self.assertIn('noindex', html)

if __name__ == '__main__':
    unittest.main()
