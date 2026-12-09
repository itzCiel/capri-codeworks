from pathlib import Path
import unittest
class SurfaceTests(unittest.TestCase):
 def test_single_stylesheet_covers_every_surface(self):
  html=(Path(__file__).parent.parent/'index.html').read_text()
  self.assertEqual(html.count('<style id='),1,'One stylesheet, no override layers')
  css=(Path(__file__).parent.parent/'src'/'styles.css').read_text()
  for token in ['.study-grid','.faq-grid','.scope','.site-header','.brief-form',':focus-visible','@media print','prefers-reduced-motion','.bento']:
   self.assertIn(token,css)
if __name__=='__main__':unittest.main()
