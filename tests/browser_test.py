from playwright.sync_api import sync_playwright
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(390,844),(768,1024),(1440,900)]:
  page=b.new_page(viewport={'width':width,'height':height},accept_downloads=True)
  errors=[];page.on('pageerror',lambda err:errors.append(str(err)))
  page.set_content((ROOT/'index.html').read_text().replace('<script src="engine.js"></script><script src="app.js"></script>', '<script>'+(ROOT/'engine.js').read_text()+'</script><script>'+(ROOT/'app.js').read_text()+'</script>'));page.locator('#asof').fill('2026-12-10')
  for k in ['literary','music','art','photo','joint','anon','post','edition','sound','broadcast','film','gov','perform','rem']:
   page.select_option('#kind',k)
   for el in page.locator('#fields input').all():
    id=el.get_attribute('id'); typ=el.get_attribute('type'); el.fill('1980-01-01' if typ=='date' else ('1990' if id=='published' else '1980'))
   page.locator('button[type=submit]').click();assert page.locator('#result').is_visible(),(width,k,page.locator('#error').inner_text());assert '2030' in page.locator('#result').inner_text() or '2040' in page.locator('#result').inner_text(),k
  page.click('#lang');assert 'Kalkulator' in page.locator('h1').inner_text();assert page.locator('#result').is_visible();page.click('#theme');assert page.locator('html').get_attribute('data-theme')=='dark';page.click('#lang');page.click('#theme');
  with page.expect_download() as dl: page.click('#export')
  assert dl.value.suggested_filename=='CopyrightMY-assessment.txt';assert 'CopyrightMY' in Path(dl.value.path()).read_text()
  page.evaluate('window.print=()=>{window.printCalled=true}');page.click('#print');assert page.evaluate('window.printCalled')
  page.click('#copy');page.wait_for_timeout(200);assert page.locator('#notice').inner_text()
  page.click('button[type=reset]');page.wait_for_timeout(100);assert page.locator('#result').is_hidden();page.click('#example');assert page.locator('#result').is_visible();assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert not errors,errors
  print(f'PASS Chromium {width}x{height}: 14 categories, language, theme, export, print handler, copy feedback, reset, example, no horizontal overflow, no page errors')
  page.close()
 b.close()
