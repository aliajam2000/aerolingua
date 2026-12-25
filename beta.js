const online=location.protocol==='https:' && /^G-[A-Z0-9]+$/.test(GA_ID)
const formOK=/^https:\/\/(forms\.gle\/|docs\.google\.com\/forms\/)/.test(FEEDBACK_URL)
let consent=false,started=false
function eventLog(name,fields={}){
 if(consent)window.gtag('event',name,fields)
}
function enableStats(){
 if(!online)return
 consent=true
 window.dataLayer=window.dataLayer||[]
 window.gtag=function(){window.dataLayer.push(arguments)}
 const s=document.createElement('script')
 s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID
 window.gtag('js',new Date())
 window.gtag('config',GA_ID,{allow_google_signals:false,allow_ad_personalization_signals:false})
 document.head.append(s)
}
function intro(){
 total=1;done=0
 page('AeroLingua  •  نسخه آزمایشی رایگان','با بازی، انگلیسی هوانوردی یاد بگیر','این بازی برای فارسی‌زبان‌هایی ساخته شده که می‌خوان واژه‌های انگلیسی هوانوردی رو یاد بگیرن. توی هر پرواز ۳ واژه رو با معنی فارسی می‌بینی، بعد با شنیدن، ساختن کلمه و کامل کردن جمله تمرینشون می‌کنی.')
 $('#counter').textContent='BETA  /  01'
 const label=document.createElement('label')
 if(online){
  label.innerHTML='<input type="checkbox" id="allow"> موافقم Google Analytics با کوکی، مسیر ورود و پیشرفت بازی رو برای بهبود نسخه آزمایشی ثبت کنه. اختیاریه.'
  box.append(label)
 }
 button(state.n===20?'دیدن نتیجه':state.n?'ادامه پرواز '+fa(state.n+1):'شروع اولین پرواز',()=>{
  if(online&&$('#allow').checked)enableStats()
  eventLog('beta_start',{flight:state.n+1})
  launch()
 },'go')
 if(formOK)feedback()
}
function feedback(){
 button('ارسال بازخورد در فرم جداگانه',()=>{
  eventLog('feedback_open')
  window.open(FEEDBACK_URL,'_blank','noopener,noreferrer')
 },'undo')
}
function poll(){
 if(formOK)feedback()
 if(!consent)return
 const host=document.createElement('div')
 host.className='poll';box.append(host)
 function ask(title,choices,after){
  host.replaceChildren()
  const t=document.createElement('div');t.textContent=title;host.append(t)
  for(const [text,code] of choices)button(text,()=>{eventLog(code);after()},'',host)
 }
 ask('این پرواز چطور بود؟',[['ساده','level_easy'],['مناسب','level_ok'],['سخت','level_hard']],()=>{
  eventLog('offer_seen')
  ask('برای یک بسته‌ی پولی مکالمه و شنیدار هوانوردی علاقه داری؟ خریدی انجام نمی‌شه.',[['بله','pro_yes'],['بستگی به قیمت داره','pro_price'],['نه','pro_no']],()=>{
   host.textContent='ممنون که نظرت رو گفتی.'
  })
 })
}
