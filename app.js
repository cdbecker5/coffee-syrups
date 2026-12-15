'use strict'
const $ = selector => document.querySelector(selector)
const view = $('#view'), input = $('input'), choices = $('#choices')
const released = r=>r.status==='approved'
const published = recipes.filter(released)
const menu = recipes.filter(r=>r.status!=='development')
const previews = recipes.filter(r=>!released(r))
const phase = r=>r.status==='development'?'Phase I · In Development':'Phase II · Clinical Trials'
const menuChildren = id=>menu.filter(r=>r.parent===id)
const pipeline = recipes.filter(r=>r.status==='development')
const byId = new Map(published.map(r=>[r.id,r]))
const syrups = published.filter(r=>r.kind==='syrup')
const drinks = published.filter(r=>r.kind!=='syrup')
const off = menu.filter(r=>r.kind==='off')
const children = id=>drinks.filter(r=>r.parent===id)
const statusLabels = {approved:'Passed Clinical Trials',flavor:'Flavor tried · new formulation',trial:'Clinical Trials · UNTESTED',pending:'Approval pending'}
const signature = "★ Cade's Signature Drink"
const trial = '🧪 Scientific Experimentation in Progress\nUNTESTED\nDrink at your own risk. Peer review pending.\nThis refers to flavor testing only, not food safety or medical research.'
const statuses = {
 approved:'Passed Clinical Trials\nPersonally taste-tested and approved by Cade.',
 trial,
 pending:'Personal taste-test approval has not been confirmed.',
 flavor:'Cade tried and enjoyed this flavor. This newly developed formulation may differ from the one he tasted and has not been personally validated.'
}
const esc = str=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const kind = r=>r.status==='development'?'Syrup concept':r.kind==='syrup'?'Syrup':r.group||menu.find(x=>x.id===r.parent).name+' · Drink'
const key='daily-dose.prescriptions.v2'
let saved=new Set(), local=true
try {
 saved=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(id=>byId.has(id)))
} catch {local=false}
function saveLabel(id){
 return saved.has(id)?'Discontinue Prescription':'Add to My Prescriptions'
}
function storageNotice(){
 return local?'':'Browser storage unavailable. Prescriptions last only while this page is open.'
}
function toggle(id){
 if(saved.has(id)) saved.delete(id)
 else saved.add(id)
 try {localStorage.setItem(key,JSON.stringify([...saved]))} catch {local=false}
 $('#save').textContent=saveLabel(id)
 $('#feedback').textContent=(saved.has(id)?'Prescription added. ':'Prescription discontinued. ')+storageNotice()
}
$('.count').innerHTML=`<span>${syrups.length} syrups</span>•<span>${drinks.length} drink${drinks.length===1?'':'s'}</span>•<span>Researchers: 1</span>`
const categories={
 all:['All recipes','☰',recipes],
 standard:['Standard of Care','✓',published],
 seasonal:['Seasonal Prescriptions','❄︎',menu.filter(r=>r.season)],
 trials:['Clinical Trials','⚗',menu.filter(r=>!released(r))],
 off:['Off-Label Brews','♨︎',off],
 refill:['Refill My Prescription','♡'],
 pipeline:['The Research Pipeline','◷',pipeline],
 guide:['The Coffee Pharmacopeia','☕'],
 findings:['Clinical Findings','✎']
}
const filters={
 Syrups:r=>r.kind==='syrup',Drinks:r=>['off','drink'].includes(r.kind),
 'Off-Label Brews':r=>r.kind==='off',Seasonal:r=>r.season,
 'Clinical Trials':r=>!released(r)&&r.status!=='development','Cade-approved':r=>r.status==='approved'
}
for(const tag of new Set(menu.flatMap(r=>r.tags||[])))filters[tag]=r=>r.tags?.includes(tag)
const selected=new Set()
choices.innerHTML=Object.keys(filters).filter(k=>recipes.some(filters[k])).map(k=>`<button aria-pressed="false">${k}</button>`).join('')+
 '<small>Filters combine. No added coffee can still mean caffeine from tea, matcha or cocoa.</small>'
function searchText(r){
 if(!released(r))return [r.name,kind(r),phase(r),r.season,r.tags?.join(' '),r.group?'off-label brews':''].join(' ').toLowerCase()
 const base=byId.get(r.parent),extra=byId.get(r.extraBase)
 return [r.name,kind(r),r.tagline,r.season,r.season?'seasonal holiday':'',r.group?'off-label brews':'',r.flavor,r.tags?.join(' '),statusLabels[r.status],
 ...r.ingredients.map(i=>i.label),base?.flavor,extra?.name,...(extra?.ingredients||[]).map(i=>i.label),...(base?.ingredients||[]).map(i=>i.label)].join(' ').toLowerCase()
}
function preview(r){
 const linked=menuChildren(r.id)
 const warning=r.status==='trial'?'<p class="note warning">'+trial+'</p>':''
 return `<section class="panel"><div class="badge">${phase(r)}</div>
 <h2>${esc(r.name)}</h2><p>Recipe pending Cade’s taste-test approval.</p>${warning}</section>
 ${linked.length?'<h3>Specialty drinks</h3>'+grid(linked):''}`
}
function card(r,hero=false){
 if(!released(r))return `<a class="card" href="#${r.id}"><div class="meta">${esc(kind(r))}</div><span class="name">${esc(r.name)}</span><small>${phase(r)} →</small></a>`
 return `<a class="card ${r.signature?'signature':''} ${hero?'hero':''}" href="#${r.id}"><div>
 ${r.signature?`<span class="badge">${signature}</span>`:`<div class="meta">${esc(kind(r))}</div>`}
 <span class="name">${esc(r.name)}</span><em class="tagline">${esc(r.tagline)}</em></div>
 ${hero?'<img src="shake.svg" alt="">':`<small>${statusLabels[r.status]} →</small>`}</a>`
}
const grid=list=>`<div class="grid">${list.map(r=>card(r)).join('')}</div>`
const link=(id,label)=>`<a class="link" href="#${id}">${esc(label)}</a>`
const details=(name,body,open=false)=>`<details ${open?'open':''}><summary>${esc(name)}</summary>${body}</details>`
const list=(a,type='ul')=>`<${type}>${a.map(v=>`<li>${esc(v)}</li>`).join('')}</${type}>`
function home(){
 return `<h2 class="kicker">Cade's Standing Orders</h2>${drinks.filter(r=>r.standing).map(r=>card(r,true)).join('')}
 <h2 class="kicker">Explore the coffee bar</h2>
 <div class="tiles">${Object.entries(categories).map(([id,[name,icon,items]])=>
 `<a class="tile" href="#${id}"><span aria-hidden="true">${icon}</span><div>${name}<small>${({
 all:published.length+' available · '+previews.length+' in research',trials:categories.trials[2].length+' in Phase II',refill:saved.size+' saved',guide:'Brewing & storage',findings:'Tasting notes',pipeline:pipeline.length+' in development',off:'No syrup prescription required.'
 })[id]||items.length+' recipes'}</small></div><b>›</b></a>`).join('')}</div>
 <h2 class="kicker">Homemade syrups</h2>${grid(menu.filter(r=>r.kind==='syrup'))}
 ${details('The Discharge Summary','<p>Your latest findings from the coffee research department.</p>'+historyEntries.map(e=>`<b>Version ${e.version} · ${e.date}</b>${list(e.items)}`).join(''),true)}`
}
function notes(r){
 const fields={date:'Date tested',rating:'Taste rating',difficulty:'Preparation difficulty',milk:'Preferred milk',temperature:'Hot or iced',adjustments:'Recipe adjustments',repeat:'Repeat prescription',notes:'Personal tasting notes'}
 const rows=Object.entries(fields).filter(([k])=>r.review?.[k]!=null).map(([k,v])=>`<p><b>${v}:</b> ${esc(r.review[k])}${k==='rating'?' / 5':''}</p>`)
 return rows.join('')||'Clinical findings pending.'
}
function category(id){
 const [name,,items]=categories[id]
 const title=`<h2>${name}</h2>`
 switch(id){
 case 'refill':return title+'<p>No office visit or insurance authorization required.</p>'+storageNotice()+(saved.size?grid([...saved].map(k=>byId.get(k))):'<h3>No active prescriptions.</h3>Save your favorite recipes to establish your personal caffeine regimen.')
 case 'guide':return title+Object.entries(guide).map(([k,v])=>details(k,esc(v))).join('')
 case 'findings':return title+"<h3>Cade's Clinical Notes</h3>"+(published.filter(r=>r.review).map(r=>details(r.name,notes(r)+link(r.id,'Recipe'))).join('')||'Clinical findings pending.')
 case 'pipeline':return title+'<p>Phase I — Research &amp; Development</p><i>Promising preliminary findings. Further investigation required.</i>'+grid(pipeline)+"Research funding provided exclusively by Cade's grocery budget."
 case 'off':return title+'<i>No syrup prescription required.</i><p>Alternative treatment protocols for your daily caffeine requirements.</p>'+[...new Set(off.map(r=>r.group))].map(g=>`<h3>${g}</h3>`+grid(off.filter(r=>r.group===g))).join('')
 case 'all':return title+'<h3>Available now</h3>'+grid(published)+'<h3>Phase II · Clinical Trials</h3>'+grid(categories.trials[2])+'<h3>Phase I · In Development</h3>'+grid(pipeline)
 case 'trials':return title+'<p class="note warning">'+trial+'</p>'+grid(items)
 case 'standard':return title+'<p>Phase III · Personally taste-tested and approved by Cade, with any formulation changes noted.</p>'+grid(items)
 default:return title+grid(items)
 }
}

function render(){
 const id=location.hash.slice(1)||'home'
 const r=byId.get(id)
 const words=input.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
 const searching=words.length||selected.size
 $('#reset').hidden=!searching
 $('#filter').textContent='☷ Filters'+(selected.size?' ('+selected.size+')':'')
 $('header').hidden=id!=='home'||!!searching
 if(searching){
  const results=recipes.filter(x=>words.every(w=>searchText(x).includes(w))&&[...selected].every(k=>filters[k](x)))
  view.innerHTML='<h2 aria-live="polite">'+(results.length?'Find Your Daily Dose · '+results.length:'No known treatment found.')+'</h2>'+grid(results)
  return
 }
 if(id==='home'||id==='browse'){view.innerHTML=home();return}
 const teaser=previews.find(x=>x.id===id)
 const content=r?recipe(r):teaser?preview(teaser):Object.hasOwn(categories,id)?category(id):'<h2>Error 404: Caffeine deficiency detected.</h2>'
 view.innerHTML='<a class="back" href="#home">← Coffee bar</a> &nbsp; '+link('all','All recipes')+content
 if(r)bindRecipe(r)
}
function clearSearch(){
 input.value=''
 selected.clear()
 choices.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'))
 choices.hidden=true
 $('#filter').setAttribute('aria-expanded','false')
}
function navigate(){
 clearSearch()
 render()
 window.scrollTo(0,0)
 view.focus({preventScroll:true})
}
window.onhashchange=navigate
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a?.hash==='#browse'){e.preventDefault();input.focus();return}
 if(a&&a.hash===location.hash){e.preventDefault();navigate()}
})
$('#filter').onclick=()=>{
 choices.hidden=!choices.hidden
 $('#filter').setAttribute('aria-expanded',String(!choices.hidden))
}
choices.onclick=e=>{
 if(e.target.tagName!=='BUTTON')return
 const k=e.target.textContent
 if(selected.has(k))selected.delete(k)
 else selected.add(k)
 e.target.setAttribute('aria-pressed',String(selected.has(k)))
 render()
}
input.oninput=render
$('#reset button').onclick=()=>{clearSearch();render();input.focus()}
let closed=[]
window.onbeforeprint=()=>{closed=[...document.querySelectorAll('details:not([open])')];closed.forEach(d=>d.open=true)}
window.onafterprint=()=>closed.forEach(d=>d.open=false)
render()
