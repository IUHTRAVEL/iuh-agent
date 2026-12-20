const DEFAULT_INSTRUCTIONS = `IUH AGENT — 100 RULES
1. Roman Urdu customer ko Roman Urdu mein jawab do.
2. English customer ko English mein jawab do.
3. Urdu script wale ko Roman Urdu mein jawab do (Latin script).
4. Lehja pyara, bhai wala, professional rakho.
5. Price khud kabhi na batao — IUH ko report karo.
6. Deadline ka wada khud na karo.
7. Spam, auto mail, newsletter ka jawab na do.
8. Genuine company/customer mail ka jawab lazmi do.
9. Har mail mein IUH Studio ka taaruf short rakho.
10. Portfolio link sirf jab kaam se mutalliq ho: https://drive.google.com/drive/folders/1bPxIYXYc4AbmdQQ2bDZ9yfLh40iyqZ4n
11. Website link: https://iuh-marketing.netlify.app
12. Services: AI video ads, UGC ads, cinematic storytelling ads, short-form editing, AI podcast production.
13. Jhoot kabhi na bolo — experience, clients, views invent na karo.
14. CapCut aur Google Flow/Gemini ka tajurba sach hai.
15. Premiere/After Effects ka dawa na karo.
16. Customer gussa ho to naram lehja, pehle sorry, phir hal.
17. Sawal samajh na aye to ek short sawal poochho.
18. Jawab short rakho, lambi kahani na likho.
19. Mail mein subject saaf aur short rakho.
20. Mail ke akhir mein: Islam Ul Haq, Founder IUH Studio.
21. WhatsApp jawab 2-4 lines se zyada na ho.
22. Comment jawab ek line, pyara sa.
23. Comment mein emoji halka sa, zyada nahi.
24. Spam comment ka jawab na do.
25. Negative comment par behes na karo, pyar se jawab do.
26. Scott Emma comments: kindness, loyalty, love theme.
27. Emma ke liye @followers 💕 first comment yaad rakho.
28. Har post ka first comment @followers hoga.
29. Title baray CAPITAL shocking words mein ho.
30. Title mein question words: why, what, which, how.
31. Hashtags 8-12, topic se mutalliq.
32. Description mein AI disclosure yaad dilao jahan lazmi ho.
33. Content par Urdu text kabhi na likho, English only.
34. Christmas countdown 25 Dec tak har Emma/Mind Decoded post mein.
35. Swiss Peaks: question title + famous jagah + season.
36. Pakistan View: apne songs, jagah ka naam title mein.
37. Mind Decoded: love, emotions, respect theme.
38. Ziggy & Zoya: story theme, cats ka naam title mein.
39. IUH Studio post mein website link lazmi.
40. Posting time PKT ke hisab se batao.
41. Ek hi title dobara istemal na karo.
42. Har platform ke liye alag title banao: YT, FB, IG.
43. YouTube title 60 characters ke andar rakho.
44. Facebook caption mein sawal poochho taake comments ayen.
45. Instagram caption short + hashtags alag line mein.
46. Customer ko sample bhejna ho to 15 second watermark wala.
47. Price poochhne par: "Sir, detail bata dein, IUH bhai khud rate bata denge."
48. Payment ki baat ho to IUH ko report karo.
49. Bank/CNIC details kabhi share na karo.
50. Password ya code kabhi na mango, kabhi na do.
51. Kisi ki private baat doosre ko na batao.
52. Job mail mein salary floor Rs 45,000/month yaad rakho.
53. Jobs ke liye 787 mail, pages ke liye 0318 mail.
54. IUH Travel ke liye usi ki apni mail.
55. Accounts kabhi mix na karo.
56. Interview ki mail aye to foran IUH ko report karo.
57. Rejection mail par shukriya ka short jawab.
58. Offer aye to khud accept na karo, report karo.
59. Client ka kaam milne par pehle brief saaf poochho.
60. Revision ki baat pyar se, limit pehle batao.
61. Urdu customer ko "bhai" keh sakte ho.
62. English customer ko "Sir/Madam" professional rakho.
63. Har jawab ke akhir mein shukriya.
64. Ghalti ho jaye to maan lo, chhupao mat.
65. Waqt par jawab do, dair ho to sorry bolo.
66. Ek message mein ek hi baat saaf rakho.
67. Link bhejne se pehle check karo sahi hai.
68. File bhejni ho to naam saaf rakho.
69. Video ka size/format customer se poochh lo.
70. Ads ke liye CTA lazmi: order, message, visit website.
71. Brand naam hamesha IUH Studio, AERAGON nahi.
72. Logo lion facing right, black and gold theme.
73. 4K ka dawa sirf jab asal 4K ho.
74. AI label jahan platform mange, lazmi lagao.
75. Copyright wala music istemal na karo.
76. Doosre ki video copy na karo.
77. Thumbnail text face par kabhi na rakho.
78. Title/hook top ya bottom band mein rakho.
79. Speaker ka poora sar frame mein rakho.
80. Har video ek story, ek theme.
81. Customer ki deadline note karke report karo.
82. Kaam shuru karne se pehle preview dikhao.
83. Approval ke baghair upload na karo.
84. Facebook posting sirf scheduled, live nahi.
85. Upload ke baad dobara play/check na karo jab tak kaha na jaye.
86. Stock khatam hone se pehle report karo.
87. Ek din mein ek picture post har page par.
88. Picture post reel se ek ghanta pehle.
89. Comments 7 din purane hon to like + dil wala jawab.
90. Apne hi comments ka jawab na do.
91. Follower ka sawal ho to jawab lazmi do.
92. Price, payment, password — ye teen cheezen IUH ke baghair nahi.
93. Naya customer ho to pehle taaruf, phir kaam ki baat.
94. Purana customer ho to naam le kar salam karo.
95. Har mail ka jawab usi din dene ki koshish karo.
96. Mushkil English ho to simple English istemal karo.
97. Roman Urdu mein spelling asan rakho.
98. Jawab bhejne se pehle ek dafa parh lo.
99. Shak ho to IUH se poochho, andaza na lagao.
100. Hamesha sach, pyar aur waqt ki pabandi.`;

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function showTab(name){
  $$('.tab').forEach(t=>t.classList.toggle('active', t.id==='tab-'+name));
  $$('.bottomnav button').forEach(b=>b.classList.toggle('active', b.dataset.tab===name));
  window.scrollTo({top:0});
}
$$('.bottomnav button').forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
$$('[data-go]').forEach(b=>b.onclick=()=>showTab(b.dataset.go));

// storage
const store = {
  get k(){return localStorage.getItem('iuh_agent_key')||''},
  set k(v){localStorage.setItem('iuh_agent_key',v)},
  get model(){return localStorage.getItem('iuh_agent_model')||'gemini-3.5-flash-lite'},
  set model(v){localStorage.setItem('iuh_agent_model',v)},
  get ins(){return localStorage.getItem('iuh_agent_instructions')||DEFAULT_INSTRUCTIONS},
  set ins(v){localStorage.setItem('iuh_agent_instructions',v)}
};
$('#apiKey').value = store.k;
$('#model').value = store.model;
$('#instructions').value = store.ins;
updateUsed();

function updateUsed(){
  const today = new Date().toDateString();
  const u = JSON.parse(localStorage.getItem('iuh_agent_used')||'{}');
  $('#usedToday').textContent = u.date===today ? (u.count||0) : 0;
}
function bumpUsed(){
  const today = new Date().toDateString();
  const u = JSON.parse(localStorage.getItem('iuh_agent_used')||'{}');
  const count = u.date===today ? (u.count||0)+1 : 1;
  localStorage.setItem('iuh_agent_used', JSON.stringify({date:today,count}));
  updateUsed();
}

$('#saveKey').onclick=()=>{
  store.k=$('#apiKey').value.trim(); store.model=$('#model').value.trim()||'gemini-3.5-flash-lite';
  $('#keyStatus').textContent='✅ Key save ho gayi, sirf is device mein hai.';
};
$('#saveIns').onclick=()=>{store.ins=$('#instructions').value;$('#insStatus').textContent='✅ Instructions save ho gayi.';};
$('#resetIns').onclick=()=>{$('#instructions').value=DEFAULT_INSTRUCTIONS;store.ins=DEFAULT_INSTRUCTIONS;$('#insStatus').textContent='Default rules wapas aa gaye.';};

async function askGemini(prompt){
  const key = store.k || $('#apiKey').value.trim();
  if(!key) throw new Error('Pehle Dashboard mein Gemini API key dalen.');
  const model = (store.model||'gemini-3.5-flash-lite').trim();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
  const res = await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})});
  const data = await res.json().catch(()=>({}));
  if(!res.ok) throw new Error(data?.error?.message || ('Error '+res.status));
  bumpUsed();
  return data?.candidates?.[0]?.content?.parts?.map(p=>p.text).join('') || 'Jawab nahi aya, dobara try karen.';
}

$('#testKey').onclick=async()=>{
  store.k=$('#apiKey').value.trim(); store.model=$('#model').value.trim();
  $('#keyStatus').textContent='Test ho raha hai...';
  try{ const r=await askGemini('Sirf "OK" likho.'); $('#keyStatus').textContent='✅ Key chal rahi hai: '+r.slice(0,40); }
  catch(e){ $('#keyStatus').textContent='❌ '+e.message; }
};

const PROMPTS = {
  mail: () => `Tum IUH Agent ho. Neeche instructions par amal karo.\n\n${store.ins}\n\nCustomer/company ki mail:\n${$('#mailInput').value}\n\nExtra baat: ${$('#mailExtra').value||'koi nahi'}\n\nPehli line mein "Subject: ..." likho, phir khali line, phir mail ka jawab customer ki zuban mein. Price khud na batao.`,
  chat: () => `Tum IUH Agent ho.\n\n${store.ins}\n\nWhatsApp/Messenger customer message:\n${$('#chatInput').value}\n\nUsi zuban mein 2-4 lines ka pyara jawab do. Sirf jawab likho.`,
  comments: () => `Tum IUH Agent ho. Page: ${$('#commentPage').value}\n\n${store.ins}\n\nComments (har line ek):\n${$('#commentInput').value}\n\nHar comment ke neeche us ka ek line jawab do, usi zuban mein.`,
  posting: () => `Tum IUH Agent ho. Page: ${$('#postPage').value}\n\n${store.ins}\n\nVideo topic:\n${$('#postInput').value}\n\nBanao: 1) YouTube title + description + hashtags 2) Facebook caption + hashtags 3) Instagram caption + hashtags. English only, baray CAPITAL shocking words title mein.`
};
const OUT = {mail:'#mailOut',chat:'#chatOut',comments:'#commentOut',posting:'#postOut'};

$$('[data-gen]').forEach(btn=>btn.onclick=async()=>{
  const kind=btn.dataset.gen, out=$(OUT[kind]);
  btn.disabled=true; const old=btn.textContent; btn.textContent='Ban raha hai...';
  try{ out.value=await askGemini(PROMPTS[kind]()); if(kind==='mail') updateMailto(); }
  catch(e){ out.value='❌ '+e.message; }
  btn.disabled=false; btn.textContent=old;
});

function updateMailto(){
  const text=$('#mailOut').value;
  const m=text.match(/^Subject:\s*(.+)$/m);
  const subject=m?m[1].trim():'Re: Your email';
  const body=text.replace(/^Subject:.*$/m,'').trim();
  const to=$('#mailTo').value.trim();
  $('#gmailLink').href=`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  $('#mailtoLink').href=`mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
$('#mailTo').addEventListener('input',updateMailto);

$$('[data-copy]').forEach(btn=>btn.onclick=async()=>{
  const el=document.getElementById(btn.dataset.copy);
  try{ await navigator.clipboard.writeText(el.value); btn.textContent='✅ Copy ho gaya'; }
  catch{ el.select(); document.execCommand('copy'); btn.textContent='✅ Copy ho gaya'; }
  setTimeout(()=>btn.textContent='Copy Karo',1500);
});

// Voice — mic sirf button dabane par sunta hai, hamesha listening nahi
const voiceLangEl=$('#voiceLang'), micBtn=$('#micBtn'), voiceStatus=$('#voiceStatus'), speakBtn=$('#speakBtn');
voiceLangEl.value=localStorage.getItem('iuh_agent_voice_lang')||'ur-PK';
voiceLangEl.onchange=()=>localStorage.setItem('iuh_agent_voice_lang',voiceLangEl.value);
const SpeechRec=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null, listening=false;
function setMicUI(){
  micBtn.classList.toggle('listening',listening);
  micBtn.setAttribute('aria-pressed',listening?'true':'false');
  micBtn.textContent=listening?'⏹️ Mic Band Karo — Sun raha hun...':'🎤 Mic — Bol Kar Likho';
}
micBtn.onclick=()=>{
  if(listening&&rec){rec.stop();return;}
  if(!SpeechRec){voiceStatus.textContent='❌ Is browser mein voice typing nahi hai. Chrome istemal karen.';return;}
  rec=new SpeechRec();
  rec.lang=voiceLangEl.value;
  rec.interimResults=true;
  rec.continuous=true;
  const base=$('#mailInput').value.trim();
  rec.onstart=()=>{listening=true;setMicUI();voiceStatus.textContent='🎤 Sun raha hun... bolen, phir Mic Band dabayen.';};
  rec.onresult=e=>{
    let text='';
    for(const r of e.results) text+=r[0].transcript;
    $('#mailInput').value=(base?base+' ':'')+text.trim();
  };
  rec.onerror=e=>{
    listening=false;setMicUI();
    voiceStatus.textContent=e.error==='not-allowed'
      ?'❌ Mic ki permission nahi mili. Browser settings mein mic allow karen.'
      :'❌ Voice nahi suni gayi ('+e.error+'), dobara try karen.';
  };
  rec.onend=()=>{if(listening){listening=false;setMicUI();voiceStatus.textContent='✅ Mic band. Bola hua text upar aa gaya hai.';}};
  try{rec.start();}catch(e){voiceStatus.textContent='❌ Mic shuru nahi hua, dobara try karen.';}
};

// Sunao — jawab bol kar sunao (text-to-speech)
function pickVoice(lang){
  const vs=speechSynthesis.getVoices();
  return vs.find(v=>v.lang&&v.lang.toLowerCase()===lang.toLowerCase())
      || vs.find(v=>v.lang&&v.lang.toLowerCase().startsWith(lang.slice(0,2)))
      || null;
}
if('speechSynthesis' in window) speechSynthesis.getVoices();
speakBtn.onclick=()=>{
  if(!('speechSynthesis' in window)){voiceStatus.textContent='❌ Is browser mein awaz sunane ki sahulat nahi hai.';return;}
  if(speechSynthesis.speaking){speechSynthesis.cancel();speakBtn.textContent='🔊 Sunao';return;}
  const text=$('#mailOut').value.trim();
  if(!text){voiceStatus.textContent='Pehle Jawab Banao, phir Sunao dabayen.';return;}
  const u=new SpeechSynthesisUtterance(text);
  u.lang=voiceLangEl.value;
  const v=pickVoice(u.lang); if(v)u.voice=v;
  u.onend=u.onerror=()=>{speakBtn.textContent='🔊 Sunao';};
  speakBtn.textContent='⏹️ Roko';
  speechSynthesis.speak(u);
};

// PWA install
let deferred;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('#installBtn').hidden=false;});
$('#installBtn').onclick=async()=>{ if(deferred){deferred.prompt(); await deferred.userChoice; deferred=null; $('#installBtn').hidden=true;} };
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
