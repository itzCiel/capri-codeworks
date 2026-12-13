from pathlib import Path
from html.parser import HTMLParser
import unittest

class Page(HTMLParser):
    def __init__(self):super().__init__();self.studies=[];self.picks=[];self.dialogs=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='button' and 'data-study' in a:self.studies.append(a)
        if tag=='button' and 'data-project-type' in a:self.picks.append(a)
        if tag=='dialog':self.dialogs.append(a)
class BoldUITests(unittest.TestCase):
    def test_original_studies_have_real_preview_and_scope_actions(self):
        html=(Path(__file__).parent.parent/'index.html').read_text();p=Page();p.feed(html)
        self.assertEqual(len(p.studies),3,'Three original design-study previews required')
        self.assertEqual(len(p.picks),6,'Each service needs a planning action on its tile and in the project guide')
        self.assertTrue(any(d.get('id')=='study-dialog' for d in p.dialogs),'Missing accessible study viewer')
        self.assertIn('not client projects',html)
        self.assertIn('original design studies',html.lower())
        self.assertIn('id="capri-styles"',html)
        self.assertEqual({x['data-project-type'] for x in p.picks},{'Website correction','Copy refresh','One-page website'})

if __name__=='__main__':unittest.main()
