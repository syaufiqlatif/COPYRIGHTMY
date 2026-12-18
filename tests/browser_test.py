from playwright.sync_api import sync_playwright
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(390,844),(768,1024),(1440,900)]:
  page=b.new_page(viewport={'width':width,'height':height},accept_downloads=True)
  errors=[];page.on('pageerror',lambda err:errors.append(str(err)))
  page.set_content((ROOT/'index.html').read_text().replace('<script src="engine.js?v=4.4"></script><script src="app.js?v=4.4"></script>', '<script>'+(ROOT/'engine.js').read_text()+'</script><script>'+(ROOT/'app.js').read_text()+'</script>'));page.locator('#asof').fill('2026-12-10')
  assert page.locator('#scope-work').is_checked()
  assert page.locator('#kind option').count()==7
  assert not page.locator('#kind option[value=gov]').count()
  for k in ['literary','music','art','edition','sound','broadcast','film','gov','anon','perform','rem']:
   if k=='gov':
    page.check('#scope-right')
    assert page.locator('#kind option').count()==4
    assert page.locator('#kind optgroup').count()==2
    assert not page.locator('#kind option[value=film]').count()
    page.click('#lang')
    assert 'Kategori hak atau kes khas' in page.locator('#kind-label').inner_text()
    page.click('#lang')
   page.select_option('#kind',k)
   for el in page.locator('#fields input:not([type=radio]):not([type=hidden])').all():
    id=el.get_attribute('id'); typ=el.get_attribute('type'); el.fill('1980-01-01' if typ=='date' else ('1990' if id=='published' else '1980'))
   page.locator('button[type=submit]').click();assert page.locator('#result').is_visible(),(width,k,page.locator('#error').inner_text());assert '2030' in page.locator('#result').inner_text() or '2040' in page.locator('#result').inner_text(),k
  page.check('#scope-work')
  assert page.locator('#kind option').count()==7
  assert not page.locator('#kind option[value=photo]').count()
  assert not page.locator('#kind option[value=joint]').count()
  assert not page.locator('#kind option[value=post]').count()
  page.select_option('#kind','literary')
  page.fill('#death','2000-01-01')
  page.select_option('#pub','after')
  page.fill('#published','2010')
  page.locator('button[type=submit]').click()
  assert '17(2)' in page.locator('#facts').inner_text()
  assert '31 December 2060' in page.locator('#expiry').inner_text()
  page.select_option('#kind','art')
  page.select_option('#artType','photo')
  assert 'person who arranged' in page.locator('#fields').inner_text()
  page.fill('#death','2000-06-01')
  page.locator('button[type=submit]').click()
  assert 'Artistic work' in page.locator('#facts').inner_text() and 'Photograph' in page.locator('#facts').inner_text()
  assert '31 December 2050' in page.locator('#expiry').inner_text()
  page.click('#lang')
  assert 'Fotograf' in page.locator('#facts').inner_text()
  page.click('#lang')
  page.select_option('#kind','literary')
  assert page.locator('#authorChoice').input_value()=='1'
  page.select_option('#authorChoice','2');assert page.locator('#death2').is_visible()
  page.fill('#death','1980-06-01');page.fill('#death2','1990-09-20')
  page.locator('button[type=submit]').click()
  assert '1 January 1991' in page.locator('#facts').inner_text()
  assert '31 December 2040' in page.locator('#expiry').inner_text()
  assert '17(4)' in page.locator('#facts').inner_text()
  page.select_option('#alive2','alive');page.locator('button[type=submit]').click()
  assert 'still alive' in page.locator('#status').inner_text()
  page.select_option('#alive2','dead');page.fill('#death2','1990-09-20')
  page.select_option('#authorChoice','3');page.fill('#death3','2000-02-29')
  page.locator('button[type=submit]').click();assert '31 December 2050' in page.locator('#expiry').inner_text()
  page.click('#lang');assert 'Pengarang' in page.locator('#fields').inner_text();assert '31 Disember 2050' in page.locator('#expiry').inner_text()
  page.click('#lang');page.select_option('#authorChoice','1');assert not page.locator('#death2').count()
  page.fill('#death','1980-06-01');page.locator('button[type=submit]').click();assert '31 December 2030' in page.locator('#expiry').inner_text()
  page.select_option('#authorChoice','more')
  page.fill('#customCount','12');page.locator('#customCount').press('Tab')
  page.select_option('#authorMode','all')
  assert page.locator('#death12').is_visible()
  page.select_option('#authorMode','last')
  assert not page.locator('#death12').count()
  page.select_option('#lastAlive','dead');page.fill('#lastDeath','2003-01-01')
  page.locator('button[type=submit]').click();assert '31 December 2053' in page.locator('#expiry').inner_text()
  assert '12 authors' in page.locator('#facts').inner_text()
  page.select_option('#authorChoice','unknown')
  page.locator('button[type=submit]').click();assert '31 December 2053' in page.locator('#expiry').inner_text()
  assert 'number unknown' in page.locator('#facts').inner_text()
  page.select_option('#lastAlive','unknown')
  page.locator('button[type=submit]').click();assert 'Expiry not determinable' in page.locator('#status').inner_text()
  page.select_option('#authorChoice','1')
  page.fill('#death','1980-06-01');page.locator('button[type=submit]').click()
  assert page.locator('label[for=asof]').inner_text()=='Check copyright status on'
  page.click('#lang');assert 'Kalkulator' in page.locator('h1').inner_text();assert page.locator('#result').is_visible();page.click('#theme');assert page.locator('html').get_attribute('data-theme')=='dark';page.click('#lang');page.click('#theme');
  with page.expect_download() as dl: page.click('#export')
  assert dl.value.suggested_filename=='CopyrightMY-assessment.txt';assert 'CopyrightMY' in Path(dl.value.path()).read_text()
  page.evaluate('window.print=()=>{window.printCalled=true}');page.click('#print');assert page.evaluate('window.printCalled')
  page.click('#copy');page.wait_for_timeout(200);assert page.locator('#notice').inner_text()
  page.check('#scope-right');page.click('button[type=reset]');page.wait_for_timeout(100);assert page.locator('#scope-work').is_checked();assert page.locator('#kind option').count()==7;assert page.locator('#result').is_hidden();page.check('#scope-right');page.click('#example');assert page.locator('#scope-work').is_checked();assert page.locator('#result').is_visible();assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert not errors,errors
  print(f'PASS Chromium {width}x{height}: two modes, 11 choices, photograph subtype and posthumous publication, author count (1, 2, 3, 12, unknown), last-author shortcut, next-year expiry, status date label, language, theme, export, print handler, copy feedback, reset, example, no horizontal overflow, no page errors')
  page.close()
 b.close()



