"""Run with python tests/site.py [site-url] using development-only Playwright and Chromium."""
import json,sys,pathlib,shutil
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8089/'
data=json.loads((root/'recipes.js').read_text()[16:].strip(';\n'))
rows=[r for r in data if r['status']=='approved']
hidden=[r for r in data if r['status']!='approved']
for r in hidden:
 assert set(r)<=set('id name status kind group season tags parent'.split()),r['id']
 assert all(isinstance(tag,str) for tag in r.get('tags',[]))
assert len(set(r['id'] for r in data))==len(data)==len(set(r['name'] for r in data))
assert [sum(r['kind']==k for r in rows) for k in ['syrup','drink','off']]==[4,1,0]
assert len(hidden)==43
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'))
 t=b.new_page(ignore_https_errors=True)
 t.set_default_timeout(3000)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.on('request',lambda req:errors.append(req.url) if not req.url.startswith(url) else None)
 t.add_init_script("""Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>window.copied=v}})
 Object.defineProperty(navigator,'share',{configurable:true,value:async d=>window.shared=d.text})""")
 def visit(target='home'):
  t.goto(url+'#'+target)
  t.wait_for_function('id=>location.hash==="#"+id',arg=target)
  t.wait_for_function("()=>document.querySelector('#view').children.length")
  if target not in ['home','refill','off','pipeline','standard','trials','seasonal','findings','guide','all']:
   t.wait_for_function("()=>document.querySelector('article h2')?.textContent===byId.get(location.hash.slice(1)).name")
  elif target!='home': t.wait_for_selector('a.back')
  else:t.wait_for_selector('.hero')
 def fits():
  assert t.evaluate('document.documentElement.scrollWidth<=innerWidth'),t.url
 visit()
 assert 'Saving you a $7 copay at Starbucks, one latte at a time.' in t.inner_text('header')
 assert '1 drink' in t.inner_text('.count')
 for width in [320,390,768,1280]:
  t.set_viewport_size(dict(width=width,height=820));fits()
  assert t.inner_text("h1 .byline")=="by 3/4 Dr. Cade" and t.locator(".byline").bounding_box()["height"]<45
 for key,num in [('standard',5),('all',48),('pipeline',6),('trials',37),('off',11),('seasonal',10)]:
  t.click('a[href="#'+key+'"]')
  t.wait_for_selector('.back')
  assert t.locator('.card').count()==num,(key,t.locator('.card').count())
  t.click('.back');t.wait_for_selector('.hero')
 for query,id in [('tiramisu','tiramisu-latte'),('chocolate','chocolate-hazelnut'),('winter','peppermint-mocha'),('banana','banana-bread'),('chai','cookie-butter-chai')]:
  t.fill('input',query)
  assert t.locator('#view a[href="#'+id+'"]').count()
 t.fill('input','qqqqqq')
 assert 'No known treatment found.' in t.inner_text('#view')
 t.click('#reset button');t.click('#filter')
 for k in ['Shaken espresso','Cade-approved']:
  t.get_by_role('button',name=k,exact=True).click()
 assert t.locator('.card').count()==1
 t.click('.card');t.wait_for_selector('#save')
 assert t.url.endswith('#brown-sugar-shaken-espresso')
 t.click('#save');t.reload();t.wait_for_selector('#save')
 assert 'Discontinue' in t.inner_text('#save')
 t.click('nav a:last-child');t.wait_for_selector('.card')
 assert t.locator('.card').count()==1
 t.click('.card');t.click('#save')
 t.click('nav a:last-child');t.wait_for_selector('text=No active prescriptions.')
 print('Navigation, filters, search and persistence passed')
 for r in hidden:
  t.goto(url+'#'+r['id'])
  t.wait_for_function("n=>document.querySelector('section.panel h2')?.textContent===n",arg=r['name'])
  assert 'Phase I · In Development' in t.inner_text('#view') if r['status']=='development' else 'Phase II · Clinical Trials' in t.inner_text('#view')
  assert t.locator('article,#size,#save,#copy,#share,#body').count()==0
  assert 'Formulation' not in t.inner_text('#view')
  fits()
 print('All previews checked')
 for r in rows:
  visit(r['id'])
  assert t.inner_text('article h2')==r['name']
  t.set_viewport_size(dict(width=320,height=750));fits()
  t.click('#copy');base=t.evaluate('copied')
  heading='Formulation'
  assert t.locator('#body summary').first.inner_text()==heading and heading in base
  assert r['tagline'] in base and r['name'] in base and t.url in base and '{' not in base
  assert ('UNTESTED' in base)==(r['status']=='trial')
  assert ('Passed Clinical Trials' in base)==(r['status']=='approved')
  assert ('★' in base)==bool(r.get('signature'))
  if r['status']=='trial':assert 'Drink at your own risk. Peer review pending.' in base
  if r['kind']=='syrup':
   t.select_option('#size','0.5');t.click('#copy');half=t.evaluate('copied')
   if r['id']=='banana-bread':assert '1/16 teaspoon ground nutmeg' in half and '10 minutes' in half
  if any(d.get('parent')==r['id'] for d in rows):
   t.click('#collection');t.click('#sendAll')
   assert t.evaluate('shared===copied')
   assert all(d['name'] not in t.evaluate('copied') for d in hidden if d.get('parent')==r['id'])
   for d in rows:
    if d.get('parent')==r['id']:assert d['tagline'] in t.evaluate('copied')
  t.select_option('#size','2');t.click('#copy');t.click('#share')
  scaled=t.evaluate('copied')
  assert scaled==t.evaluate('shared') and scaled!=base and '{' not in scaled
  if r['id']=='brown-sugar-shaken-espresso':assert '4 shots espresso' in scaled and '2–4 tbsp' in scaled
  t.click('#original');t.click('#copy');assert base==t.evaluate('copied')
  t.click('#link');assert t.evaluate('copied')==t.url
  t.set_viewport_size(dict(width=1280,height=820));fits()
 t.evaluate('delete navigator.share');t.click('#share');assert t.evaluate('copied')==base
 t.click('details summary');assert not t.locator('details').first.evaluate('d=>d.open')
 t.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('off')}})")
 t.reload();t.click('#save');assert 'unavailable' in t.inner_text('#feedback')
 assert not errors,errors
 print('All recipe links, sizes, statuses, mobile/desktop widths, copy/share payloads, fallback and disabled storage passed')
