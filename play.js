const $=q=>document.querySelector(q), box=$('#box'),tools=$('#tools')
const deck=[words[2],words[1],words[3],words[0],...words.slice(4)]
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const key='aero.night.1'
let state={n:0,weak:[],score:0},queue,group,total,done,combo,miss,q,w,token=0
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{}
const fa=n=>n.toLocaleString('fa-IR')
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
let baseScore=0, correct=0,reviewMode=false
function button(label,fn,cls='',host=box){
 const b=document.createElement('button');b.textContent=label;b.className=cls;const view=token;b.onclick=()=>{if(token===view&&!b.disabled)fn()};b.dir='auto';host.append(b);return b
}
function page(tag,title,sub=''){
 $('#tag').style.color='';token++;window.speechSynthesis?.cancel()
 $('#tag').textContent=tag
 $('h1').textContent=title;$('h1').className=title.length>16?'small':''
 $('#sub').dir='auto';$('#sub').textContent=sub;$('#msg').textContent='';$('#msg').className=''
 tools.replaceChildren();box.replaceChildren()
 $('#counter').textContent='AL '+String(Math.min(20,state.n+1)).padStart(2,'0')+'   /   '+state.score+' XP'
 $('#bar').style.width=100*done/total+'%'
}
function audio(label,text,fallback){
 if(!window.speechSynthesis){fallback?.();return}
 const t=token
 const b=button(label,()=>{
  speechSynthesis.cancel()
  const fail=()=>{if(token===t){if(fallback)fallback();else $('#msg').textContent='صدای انگلیسی در دسترس نیست'}}
  try{
   let u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=.88
   u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))fail()}
   speechSynthesis.speak(u)
  }catch{fail()}
 },'',tools)
 b.insertAdjacentHTML('afterbegin','<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9H7L12 5V19L7 15H3Z M16 9Q19 12 16 15M19 6Q25 12 19 18"/></svg>')
}
function launch(){
 if(state.n>=20){total=done=1;return end()}
 group=deck.slice(state.n*3,state.n*3+3)
 reviewMode=false;baseScore=state.score;correct=0;done=combo=miss=0
 queue=group.map((x,i)=>({id:x.id,type:'learn',i}))
 const add=(i,type)=>queue.push({id:group[i].id,type})
 add(0,'gap');add(2,'listen');add(1,'gap')
 if(state.n){
  const old=state.weak[0]??deck[Math.floor(Math.random()*state.n*3)].id
  queue.push({id:old,type:'build',old:true})
 }
 add(0,'build');add(2,'gap');add(1,'build');add(0,'listen');add(2,'build')
 total=queue.length;next()
}
function next(){
 if(!queue.length)return finish()
 q=queue.shift();w=words[q.id]
 if(q.type==='learn'){
  page(units[w.u][0]+'   •   واژه '+fa(q.i+1)+' از ۳',w.en,w.fa)
  audio('تلفظ',w.en)
  const ex=document.createElement('div');ex.dir='ltr';ex.textContent=examples[w.id];ex.style.cssText='font:17px/1.5 Arial;color:#c3d6ea;margin-bottom:12px'
  box.append(ex)
  button(q.i===2?'شروع چالش':'واژه بعدی',()=>{done++;next()},'go');return
 }
 const title=q.practice?'تمرین بدون امتیاز':q.old?'مرور پرواز قبلی':q.retry?'فرصت دوباره':''
 if(q.type==='build'){
  page(title||'واژه رو با تکه‌ها بساز',w.fa,title?'تکه‌ها رو به ترتیب لمس کن':'')
  return build()
 }
 const gap=w.ex.replace(w.en.toLowerCase(),'_____')
 if(q.type==='gap'){
  page(title||'پیام رو کامل کن',gap)
  button('راهنما (۵ امتیاز)',()=>{$('#sub').textContent=w.fa;q.help=true;tools.replaceChildren()},'',tools)
 }else{
  page(title||'پیام رادیویی','کدوم معنی رو شنیدی؟')
  const fallback=()=>{tools.replaceChildren();$('h1').textContent=w.en;$('#tag').textContent='معنی رو انتخاب کن'}
  audio('شنیدن واژه',w.en,fallback)
  if(tools.children.length)button('بدون صدا',fallback,'',tools)
 }
 const pool=deck.slice(Math.floor(deck.indexOf(w)/3)*3,Math.floor(deck.indexOf(w)/3)*3+3)
 shuffle(pool).forEach((x,i)=>{
  let b=button(q.type==='gap'?x.en:x.fa,()=>answer(x.id),'opt')
  b.dataset.key='ABC'[i]
 })
}
function build(){
 const clean=w.en.toLowerCase().replace(/[^a-z]/g,'')
 let chunks=clean.match(clean.length>14?/.{1,4}/g:clean.length>8?/.{1,3}/g:/.{1,2}/g)
 if(chunks.length<3)chunks=clean.split('')
 const foil=shuffle(['a','e','i','o','u','s','r','t','n']).map(c=>chunks[0].slice(0,-1)+c).find(x=>!chunks.includes(x))
 const display=document.createElement('div');display.className='output'
 const bank=document.createElement('div');bank.className='bank';box.append(display,bank)
 let used=[]
 const render=()=>{
  const guess=used.map(b=>b.textContent).join('')
  display.textContent=guess+'·'.repeat(Math.max(0,clean.length-guess.length))
  check.disabled=guess.length!==clean.length
  undo.disabled=!used.length
  for(const b of bank.children)b.disabled=used.includes(b)||guess.length+b.textContent.length>clean.length
 }
 for(const s of shuffle([...chunks,foil])){
  const b=button(s,()=>{used.push(b);render()},'',bank)
 }
 const undo=button('پاک کردن آخرین تکه',()=>{used.pop();render()},'undo')
 const check=button('بررسی',()=>answer(used.map(b=>b.textContent).join('')),'go')
 button(reviewMode?'حرف اول':'حرف اول (۵ امتیاز)',()=>{q.help=true;$('#msg').textContent=clean[0].toUpperCase();tools.replaceChildren()},'',tools)
 render()
}
function answer(value){
 if(q.answered||q.type==='learn')return
 const spelling=q.type==='build'
 const expected=w.en.toLowerCase().replace(/[^a-z]/g,'')
 if(spelling?(typeof value!=='string'||value.length!==expected.length):!words[value])return
 q.answered=true
 const ok=spelling?value===expected:value===q.id
 const chosen=spelling?value:(q.type==='listen'?words[value].fa:words[value].en)
 if(!started){
  started=true;eventLog('first_answer')
  try{
   const first=Number(localStorage.getItem('betaFirstPlay'))
   if(!first)localStorage.setItem('betaFirstPlay',String(Date.now()))
   else if(Date.now()-first>=86400000)eventLog('return_24h')
  }catch{}
 }
 if(state.n===1)eventLogOnce()

 const gain=ok&&!reviewMode&&!q.practice?(q.help||q.retry?5:10):0
 state.score+=gain;done++
 if(ok){
  correct++;combo++
  if(q.old&&!q.help)state.weak=state.weak.filter(id=>id!==w.id)
 }else{
  combo=0;miss++
  if(!state.weak.includes(w.id))state.weak.push(w.id)
  if(!q.retry){
   const retry={id:w.id,type:q.type==='build'?'gap':'build',retry:true,old:q.old}
   if(queue.length<2){
    let other=group.find(x=>x!==w&&x.id!==queue[0]?.id)
    queue.push({id:other.id,type:'listen',retry:true,practice:true});total++
   }
   let pos=Math.min(2,queue.length)
   if(queue[pos-1].id===w.id)pos--
   queue.splice(pos,0,retry);total++
  }
 }
 const note=reviewMode||q.practice?'تمرین بدون امتیاز':q.help?'با راهنما':q.retry?'فرصت دوباره':''
 page((ok?'✓ درست زدی':'✕ اشتباه زدی')+'  •  '+(gain?'+'+fa(gain):'۰')+' امتیاز'+(note?'  •  '+note:''),w.en,w.fa)
 $('#tag').style.color=ok?'#68f2cf':'#ff967f'
 if(!ok){
  $('h1').textContent='پاسخ صحیح'
  $('h1').className='small'
  $('#sub').textContent=w.en+' — '+w.fa
  $('#sub').dir='ltr'
  $('#msg').textContent='جواب تو — '+chosen
 }else{
  $('#msg').textContent=combo>=3?fa(combo)+' پاسخ درست پیاپی — '+w.ex:w.ex
 }
 $('#msg').dir='auto';$('#msg').className=ok?'':'err'
 audio('شنیدن جمله',w.ex)
 button(queue.length?'ادامه':reviewMode?'پایان مرور':'فرود',next,'go')
}
function summary(){
 return fa(correct)+' درست، '+fa(miss)+' غلط  •  '+fa(state.score-baseScore)+' امتیاز این دور'
}
function finish(){
 if(state.n<20){
  eventLog('flight_complete',{flight:state.n+1,mistakes:miss})
  if(!state.n)eventLog('flight_one_done')
  if(state.n===19)eventLog('all_done')
 }
 state.n=Math.min(20,state.n+1);save()
 if(state.n===20){end();$('#msg').textContent=summary();return}
 page(miss?'گزارش پرواز':'پرواز بدون خطا','پرواز '+fa(state.n)+' تمام شد',summary())
 $('#msg').textContent=group.map(x=>x.en).join('  ·  ')
 $('#msg').dir='ltr'
 $('#counter').textContent='AL '+String(state.n).padStart(2,'0')+'   /   '+state.score+' XP'
 button('پرواز بعدی',launch,'go')
 if(state.n===1)poll();else if(formOK)feedback()
}
function end(){
 page('۲۰ پرواز  •  ۶۰ واژه','مسیر کامل شد',state.weak.length?fa(state.weak.length)+' واژه برای مرور داری':'همه پروازها رو پشت سر گذاشتی')
 if(state.weak.length)button('مرور واژه‌های دشوار',()=>{
 reviewMode=true;correct=0;baseScore=state.score;group=state.weak.map(id=>words[id]);queue=group.map(x=>({id:x.id,type:'build',old:true,retry:true}))
 total=queue.length;done=miss=combo=0;next()
 },'go')
 button('شروع دوباره',()=>{state={n:0,weak:[],score:0};save();launch()})

 if(formOK)feedback()
}
let second=false
function eventLogOnce(){if(!second){second=true;eventLog('second_play')}}
intro()
