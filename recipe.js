function fraction(n){
 const parts=['','1/16','⅛','3/16','¼','5/16','⅜','7/16','½','9/16','⅝','11/16','¾','13/16','⅞','15/16']
 if(!Number.isInteger(n*16))return String(Number(n.toFixed(5)))
 const ticks=Math.round(n*16),whole=Math.floor(ticks/16),part=parts[ticks%16]
 return (whole||'')+(whole&&part.includes('/')?' ':'')+part
}
function amount(i,f,min=false){
 if(i.qty==null)return i.label
 const hi=(min?i.qty:i.max||i.qty)*f
 const label=i.label.replace(/^(additional )?(ripe )?(cups?|tablespoons?|teaspoons?|shots?|ounces?|bananas?)(?= |,|$)/,(_,a,b,u)=>(a||'')+(b||'')+u.replace(/s$/,'')+(hi>1?'s':''))
 return fraction(i.qty*f)+(i.max&&!min?'–'+fraction(hi):'')+' '+label
}
function allergy(r){
 const full=[r,byId.get(r.parent),byId.get(r.extraBase)].filter(Boolean)
 const text=full.flatMap(x=>x.ingredients.map(i=>i.label)).join(' ').toLowerCase()
 const a=[]
 if(/peanut/.test(text))a.push('Contains peanuts.')
 if(/milk|cream|mascarpone|nutella|unsalted butter/.test(text.replace(/(oat|almond) milk/g,'')))a.push('Includes milk or a dairy option.')
 if(/biscoff/.test(text))a.push('Biscoff typically contains wheat and soy.')
 if(/nutella/.test(text))a.push('Nutella contains hazelnuts (tree nuts) and typically soy.')
 if(/almond milk/.test(text))a.push('Contains almonds (tree nuts).')
 if(/almond extract|hazelnut extract/.test(text))a.push('Tree nut flavoring: verify whether the extract contains actual nuts.')
 if(/extract/.test(text))a.push('Check extract sources for tree nuts, dairy and other allergens.')
 if(/oat milk/.test(text))a.push('Check oats for gluten cross-contact.')
 return [...a,'Verify packaged ingredients, syrups and toppings for milk, nuts, wheat, soy and cross-contact. Swapping milk alone does not guarantee a dairy-free drink.'].join(' ')
}
function prepare(r,f){
 const format=s=>s.replace(/\{(\d+)(\.min|\.unit)?\}/g,(_,index,mode)=>mode==='.unit'?amount({...r.ingredients[index],label:'teaspoon'},f):amount(r.ingredients[index],f,!!mode))
 const ingredients=r.ingredients.map(i=>amount(i,f))
 const steps=r.steps.map(format)
 const pearls=(r.pearls||[]).map(format)
 if(r.tags?.includes('Shaken espresso'))pearls.push('Cool the espresso in an open cup with ice before shaking. Never seal hot liquid in a shaker.')
 if(r.tags?.includes('No added coffee')&&!r.tags.includes('Caffeine-free')&&!pearls.some(x=>x.includes('caffeine')))pearls.push('No added coffee. Tea, matcha and cocoa can still contain caffeine.')
 return {ingredients,steps,pearls,storage:r.storage&&format(r.storage)}
}
function recipe(r){
 const syrup=r.kind==='syrup'
 const sizes=syrup?[[0.5,'Half batch'],[1,'Standard batch'],[2,'Double batch']]:[[1,'One serving'],[2,'Two servings']]
 const parent=byId.get(r.parent)
 const related=children(r.id)
 return `<article class="panel ${r.signature?'signature':''}">
 ${r.signature?`<span class="badge">${signature}</span>`:''}
 <div class="meta">${esc(kind(r))} ${r.season?' · '+r.season:''}</div>
 <h2>${esc(r.name)}</h2><em class="tagline">${esc(r.tagline)}</em>
 <div class="note ${r.status==='trial'?'warning':''}">${r.status==='trial'?'<strong>🧪 Scientific Experimentation in Progress</strong>\n<b>UNTESTED</b>\n<i>Drink at your own risk. Peer review pending.</i>\n'+trial.split('\n')[3]:esc(statuses[r.status])}</div>
 ${parent?'Base syrup · '+link(parent.id,parent.name):''}
 ${r.extraBase?' + '+link(r.extraBase,byId.get(r.extraBase).name):''}
 <div class="row"><label for="size">Dosage Adjustment</label><select id="size">${sizes.map(([v,l])=>`<option value="${v}" ${v===1?'selected':''}>${l}</option>`).join('')}</select><button id="original">Reset</button></div>
 <div id="body"></div>
 <div class="actions"><button id="save" class="primary">${saveLabel(r.id)}</button><button id="copy">Copy recipe</button><button id="share">Share recipe</button><button id="link">Copy link</button>${related.length?'<button id="collection">Copy with drinks</button><button id="sendAll">Share with drinks</button>':''}</div>
 <div id="feedback" role="status">${storageNotice()}</div>
 ${details("Cade's Clinical Notes",notes(r))}
 </article>
 ${related.length?'<h3>Specialty drinks</h3>'+grid(related):''}`
}
function bindRecipe(r){
 const size=$('#size')
 let text
 function update(){
  const {ingredients,steps,pearls,storage}=prepare(r,Number(size.value))
  const dose='Recommended Dosage: '+size.selectedOptions[0].text
  const [split,label]=r.section||[ingredients.length,'']
  const fields=[
   [r.kind==='syrup'?'Formulation':'Prescription Ingredients',ingredients.slice(0,split)],
   [label,ingredients.slice(split)],
   ['Administration Instructions',steps,'ol'],
   ['Storage Protocol',storage],
   ['Clinical Pearls',pearls],
   ['Allergen Information',allergy(r)]
  ].filter(([,v])=>v?.length)
  $('#body').innerHTML=`<b>${dose}</b>`+fields.map(([heading,v,type])=>details(heading,Array.isArray(v)?list(v,type):`<p class="note">${esc(v)}</p>`,heading!=='Allergen Information')).join('')
  const name=r.name+(r.kind==='syrup'?' Syrup':'')
  text=[r.signature?signature:'',name,r.tagline,statuses[r.status],r.parent?'Base syrup: '+byId.get(r.parent).name:'',dose,
    ...fields.map(([heading,v,type])=>heading+'\n'+(Array.isArray(v)?v.map((line,i)=>(type?i+1+'. ':'• ')+line).join('\n'):v)),
    'The Daily Dose by Cade',location.href].filter(Boolean).join('\n\n')
 }
 const report=s=>$('#feedback').textContent=s
 async function copy(value){
  try{await navigator.clipboard.writeText(value);report('Copied!')}
  catch{prompt('Copy this text:',value)}
 }
 size.onchange=update
 $('#original').onclick=()=>{size.value='1';update()}
 $('#save').onclick=()=>toggle(r.id)
 $('#link').onclick=()=>copy(location.href)
 $('#copy').onclick=()=>copy(text)
 function collection(){
  const items=children(r.id).map(d=>{
   const {ingredients,steps,pearls}=prepare(d,1)
   if(d.section)ingredients.splice(d.section[0],0,d.section[1]+':')
   return [d.signature?signature:'',d.name,d.tagline,statuses[d.status],...ingredients,...steps,...pearls,allergy(d),location.href.split('#')[0]+'#'+d.id].filter(Boolean).join('\n')
  })
  return [text,'Specialty drinks (one serving each)',...items].join('\n\n')
 }
 if($('#collection')){
  $('#collection').onclick=()=>copy(collection())
  $('#sendAll').onclick=()=>share(collection())
 }
 $('#share').onclick=()=>share(text)
 async function share(text){
  if(navigator.share){
   try{await navigator.share({title:r.name+' — The Daily Dose by Cade',text});return}
   catch(e){if(e.name==='AbortError')return}
  }
  await copy(text)
 }
 update()
}

