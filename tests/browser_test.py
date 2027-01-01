from playwright.sync_api import sync_playwright
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
ROOT=Path(__file__).resolve().parents[1]
with ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(ROOT))) as server, sync_playwright() as p:
 Thread(target=server.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{server.server_port}/index.html'
 b=p.chromium.launch(args=['--no-sandbox'])
 for width,height in [(390,844),(768,1024),(1440,900)]:
  page=b.new_page(viewport={'width':width,'height':height},accept_downloads=True)
  errors=[];page.on('pageerror',lambda err:errors.append(str(err)))
  page.goto(url);page.locator('#asof').fill('2026-12-10')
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
   for el in page.locator('#fields input:not([type=radio]):not([type=hidden]):visible').all():
    id=el.get_attribute('id'); typ=el.get_attribute('type'); el.fill('1980-01-01' if typ=='date' else ('1990' if id=='published' else '1980'))
   page.locator('button[type=submit]').click();assert page.locator('#result').is_visible(),(width,k,page.locator('#error').inner_text());assert '2030' in page.locator('#result').inner_text() or '2040' in page.locator('#result').inner_text(),k
  page.check('#scope-right')
  page.select_option('#kind','anon')
  assert 'real identity' in page.locator('label[for=identity]').inner_text()
  assert not page.locator('#made').is_visible()
  page.fill('#published','1990')
  page.locator('#anon-dates > summary').click()
  page.fill('#made','2000')
  assert 'published in 1990 but created in 2000' in page.locator('#anon-date-alert').inner_text()
  page.locator('button[type=submit]').click()
  assert 'work must be created before' in page.locator('#error').inner_text()
  page.fill('#published','2000')
  page.fill('#made','1990')
  assert not page.locator('#anon-date-alert').is_visible()
  page.locator('button[type=submit]').click()
  assert '31 December 2050' in page.locator('#expiry').inner_text()
  page.fill('#made','')
  page.locator('button[type=submit]').click()
  assert '31 December 2050' in page.locator('#expiry').inner_text()
  page.click('#example')
  assert page.locator('#kind').input_value()=='anon'
  assert '31 December 2055' in page.locator('#expiry').inner_text()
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
  assert page.locator('#origin-my').is_checked()
  assert not page.locator('#foreignEnd').count()
  page.click('#malaysian-example')
  assert page.locator('#origin-my').is_checked()
  assert '31 December 2050' in page.locator('#expiry').inner_text()
  assert 'Copyright status report' in page.locator('#report-title').inner_text()
  assert page.locator('#status-panel').get_attribute('data-tone')=='positive'
  assert 'Status checked on' in page.locator('#report-asof').inner_text()
  assert 'Not an official certificate' in page.locator('.report-disclaimer').inner_text()
  page.emulate_media(media='print')
  assert page.locator('#report-card').is_visible()
  assert not page.locator('.formpanel').is_visible()
  assert not page.locator('#print').is_visible()
  assert not page.locator('#edit-calculation').is_visible()
  assert page.locator('.report-disclaimer').is_visible()
  page.emulate_media(media='screen')
  page.click('#foreign-example')
  assert page.locator('#origin-foreign').is_checked()
  assert page.locator('#country').input_value()=='GB'
  page.click('#countrySearch')
  assert page.locator('#country-list [role=option]').count()==251
  page.locator('#countrySearch').press('Escape')
  assert not page.locator('#country-list').is_visible()
  assert not page.locator('#country').is_visible()
  assert not page.locator('#foreignEnd').is_visible()
  assert 'Life + 70 years' in page.locator('.country-term').inner_text()
  assert '31 December 2050' in page.locator('#expiry').inner_text()
  assert '31 December 2070' in page.locator('#facts').inner_text()
  assert page.locator('#status-panel').get_attribute('data-tone')=='limited'
  assert '5(1)–(2)' in page.locator('#facts').inner_text()
  page.locator('#foreign-advanced > summary').click()
  assert page.locator('#foreignEnd').is_visible()
  assert not page.locator('#foreignBasis').is_visible()
  page.locator('#foreign-legal > summary').click()
  page.select_option('#foreignBasis','only')
  page.fill('#foreignEnd','2040-06-30')
  page.locator('button[type=submit]').click()
  assert '30 June 2040' in page.locator('#expiry').inner_text()
  assert '1 July 2040' in page.locator('#facts').inner_text()
  page.fill('#foreignEnd','')
  page.locator('button[type=submit]').click()
  assert 'conditional' in page.locator('#status').inner_text()
  assert 'conditional' in page.locator('#expiry').inner_text()
  page.fill('#foreignEnd','2070-12-31')
  page.select_option('#foreignBasis','unknown')
  page.locator('button[type=submit]').click()
  assert 'Conditional earlier date' in page.locator('#facts').inner_text()
  page.click('#lang')
  assert 'karya asing' in page.locator('label[for=origin-foreign]').inner_text().lower()
  assert 'bersyarat' in page.locator('#status').inner_text()
  page.click('#lang')
  page.select_option('#foreignBasis','direct')
  assert not page.locator('#foreignEnd').count()
  page.locator('button[type=submit]').click()
  assert '31 December 2050' in page.locator('#expiry').inner_text()
  page.fill('#countrySearch','Ind')
  assert page.locator('#country-option-IN').is_visible()
  page.click('#country-option-IN')
  assert 'Life + 60 years' in page.locator('.country-term').inner_text()
  page.locator('button[type=submit]').click()
  assert '31 December 2060' in page.locator('#facts').inner_text()
  page.fill('#countrySearch','M')
  assert page.locator('#country-option-MY').is_visible()
  assert page.locator('#country-option-MT').is_visible()
  assert not page.locator('#country-option-JP').count()
  assert all(t.startswith('M') for t in page.locator('#country-list [role=option]').all_text_contents())
  page.click('#country-option-MT')
  assert page.locator('#country').input_value()=='MT'
  page.fill('#countrySearch','Japan')
  assert page.locator('#country-option-JP').is_visible()
  page.locator('#countrySearch').press('ArrowDown')
  page.locator('#countrySearch').press('Enter')
  assert page.locator('#country').input_value()=='JP'
  assert 'Life + 70 years' in page.locator('.country-term').inner_text()
  page.check('#origin-unknown')
  assert not page.locator('#country').count()
  page.check('#origin-my')
  assert not page.locator('#country').count()
  page.click('#malaysian-example');page.fill('#death','1900-01-01');page.locator('button[type=submit]').click();assert page.locator('#status-panel').get_attribute('data-tone')=='expired'
  page.select_option('#alive','unknown');page.locator('button[type=submit]').click();assert page.locator('#status-panel').get_attribute('data-tone')=='neutral'
  page.check('#scope-right');page.click('button[type=reset]');page.wait_for_timeout(100);assert page.locator('#scope-work').is_checked();assert page.locator('#kind option').count()==7;assert page.locator('#result').is_hidden();page.check('#scope-right');page.click('#example');assert page.locator('#scope-work').is_checked();assert page.locator('#result').is_visible();assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert not errors,errors
  assert page.locator('#edit-calculation').is_visible()
  expiry=page.locator('#expiry-date').inner_text()
  kind=page.locator('#kind').input_value()
  page.click('#edit-calculation')
  assert page.evaluate("document.activeElement.id")=='form-heading'
  assert page.locator('#kind').input_value()==kind
  assert page.locator('#expiry-date').inner_text()==expiry
  page.click('#lang')
  assert page.locator('#edit-calculation').inner_text()=='Ubah butiran pengiraan'
  page.click('#theme')
  page.reload()
  assert page.locator('html').get_attribute('lang')=='ms'
  assert page.locator('html').get_attribute('data-theme')=='dark'
  assert page.locator('#theme').get_attribute('aria-pressed')=='true'
  assert page.locator('#result').is_hidden()
  assert page.locator('#kind').input_value()=='literary'
  assert page.locator('#death').input_value()==''
  assert page.evaluate("JSON.parse(localStorage.getItem('copyrightmy.display.v1'))")=={'language':'ms','theme':'dark'}
  assert not errors,errors
  print(f'PASS display preferences and edit navigation {width}x{height}')
  print(f'PASS Chromium {width}x{height}: two modes, 11 choices, photograph subtype and posthumous publication, author count (1, 2, 3, 12, unknown), last-author shortcut, origin radio cards and examples, searchable country combobox with initial-letter and keyboard selection, shorter-term comparison, next-year expiry, status date label, language, theme, export, print handler, copy feedback, reset, example, no horizontal overflow, no page errors')
  page.click('#lang')
  page.click('#malaysian-example')
  assert page.locator('#copyright-timeline').is_visible()
  assert '2050-12-31' in page.locator('#copyright-timeline').inner_text()
  page.locator('#knowledge-query').fill('foreign')
  assert page.locator('#knowledge-results details').count()==1
  page.locator('#knowledge-query').fill('zzzzzz')
  assert 'No matches' in page.locator('#knowledge-results').inner_text()
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  assert not errors,errors
  page.close()
 b.close()



