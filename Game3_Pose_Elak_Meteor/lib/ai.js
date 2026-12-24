// Enjin AI untuk ketiga-tiga game. Murid tidak perlu ubah fail ini.
const $=i=>document.getElementById(i),G=$('g').getContext('2d'),C=$('cam').getContext('2d'),FAIL=['model.json','weights.bin','metadata.json'];
const AI={act:'diam',on:false,model:null,map:{},ui:[]},say=t=>{$('s').textContent=t},HOS=location.protocol.startsWith('http');
const RUPA={image:'gambar',audio:'audio',pose:'pose'},asal=window.fetch.bind(window),maya={};
window.fetch=(u,o)=>{const l=String(u.url||u),n=l.split('/').pop();if(l.includes('/posenet/')&&window.POSENET&&POSENET[n])return Promise.resolve(new Response(Uint8Array.from(atob(POSENET[n]),c=>c.charCodeAt(0)),{headers:{'Content-Type':n.endsWith('json')?'application/json':'application/octet-stream'}}));
  if(l.startsWith('https://model.invalid/'))return Promise.resolve(new Response(maya[n],{headers:{'Content-Type':n.endsWith('json')?'application/json':'application/octet-stream'}}));return asal(u,o)};
async function pasang(f){say('Memasang model...');for(const n of FAIL)if(!f[n])throw Error('Tiada '+n+'. Pilih folder my_model yang sudah di-extract.');
  let d;try{d=JSON.parse(await f['metadata.json'].text())}catch(e){throw Error('metadata.json rosak. Download model sekali lagi.')}
  const j=d.tfjsSpeechCommandsVersion||d.wordLabels?'audio':/pose/.test(d.packageName)?'pose':/image/.test(d.packageName)?'image':'';if(j!==JENIS)throw Error('Ini model '+(RUPA[j]||'lain')+'. Game ini perlukan model '+RUPA[JENIS]+'.');
  const F=(n,t)=>new File([f[n]],n,{type:t}),a=[F('model.json','application/json'),F('weights.bin','application/octet-stream'),F('metadata.json','application/json')];let L;
  if(JENIS==='audio'){for(const n of FAIL)maya[n]=f[n];AI.model=speechCommands.create('BROWSER_FFT',undefined,'https://model.invalid/model.json','https://model.invalid/metadata.json');await AI.model.ensureModelLoaded();L=AI.model.wordLabels()}
  else{AI.model=await(JENIS==='pose'?tmPose:tmImage).loadFromFiles(...a);L=AI.model.getClassLabels()}
  $('m').textContent='';AI.ui=[];const T=L.map(l=>PADANAN[l]||Object.keys(GERAKAN).find(k=>TEKA[k]&&TEKA[k].test(l))||'diam');if(T.every(x=>x==='diam'))Object.keys(GERAKAN).slice(0,L.length).forEach((k,i)=>T[i]=k);
  for(const[i0,l]of L.entries()){const g=T[i0];AI.map[l]=g;
    const r=document.createElement('div'),t=document.createElement('span'),s=document.createElement('select'),b=document.createElement('div'),i=document.createElement('i');r.className='r';b.className='bar';t.textContent=l;s.setAttribute('aria-label','Gerakan untuk '+l);for(const k in GERAKAN)s.add(new Option(GERAKAN[k],k));s.value=g;s.onchange=()=>{AI.map[l]=s.value;say('Untuk kekalkan pilihan ini, tulis dalam PADANAN di game.js.')};b.append(i);r.append(t,s,b);$('m').append(r);AI.ui.push([l,t,i])}
  $('c').disabled=false;say('Model sedia. '+(JENIS==='audio'?'Buka mikrofon.':'Buka kamera.'))}
$('z').onchange=async e=>{const f={};for(const x of e.target.files)if(FAIL.includes(x.name))f[x.name]=x;e.target.value='';try{await pasang(f)}catch(x){say(x.message)}};
if(HOS)addEventListener('load',async()=>{try{const f={};say('Mencari folder my_model...');for(const n of FAIL){const r=await asal('my_model/'+n);if(!r.ok)throw 0;f[n]=await r.blob()}await pasang(f);$('pilih').textContent='Model dibaca daripada folder my_model.'}catch(e){say(e.message||'Folder my_model tidak lengkap. Semak model.json, weights.bin dan metadata.json.')}});
function keputusan(r){const t=r.reduce((a,b)=>b[1]>a[1]?b:a),lama=AI.act;AI.act=t[1]>=YAKIN?AI.map[t[0]]:'diam';for(const[l,s,i]of AI.ui){const v=Math.round(r.find(q=>q[0]===l)[1]*100);s.textContent=l+' '+v+'%';i.style.width=v+'%'}if(AI.act!==lama&&window.bilaTukar)bilaTukar(AI.act)}
async function lihat(){if(!AI.on)return;try{const w=AI.web;w.update();let r,p;if(JENIS==='pose'){const q=await AI.model.estimatePose(w.canvas);p=q.pose;r=await AI.model.predict(q.posenetOutput)}else r=await AI.model.predict(w.canvas);if(!AI.on)return;keputusan(r.map(q=>[q.className,q.probability]));C.drawImage(w.canvas,0,0,200,200);if(p){tmPose.drawKeypoints(p.keypoints,.5,C);tmPose.drawSkeleton(p.keypoints,.5,C)}}catch(e){say('Model tersekat: '+e.message)}setTimeout(lihat,40)}
const BUKA=$('c').textContent;
$('c').onclick=async()=>{const b=$('c');b.disabled=true;if(AI.on){AI.on=false;AI.act='diam';if(JENIS==='audio')await AI.model.stopListening();else AI.web.stop();C.clearRect(0,0,200,200);b.textContent=BUKA;$('p').disabled=true;say('Ditutup.')}
  else try{if(JENIS==='audio'){await AI.model.listen(async x=>{keputusan(AI.model.wordLabels().map((l,i)=>[l,x.scores[i]]));gelombang(x.scores)},{probabilityThreshold:0,invokeCallbackOnNoiseAndUnknown:true,overlapFactor:.6,suppressionTimeMillis:0})}
    else{const n=JENIS==='pose'?200:224;AI.web=new(JENIS==='pose'?tmPose:tmImage).Webcam(n,n,true);await AI.web.setup();await AI.web.play()}
    AI.on=true;b.textContent=BUKA.replace('Buka','Tutup');$('p').disabled=false;say('Uji dahulu, kemudian tekan Main.');if(JENIS!=='audio')lihat()}catch(e){say((JENIS==='audio'?'Mikrofon':'Kamera')+' tidak dapat dibuka. Semak kebenaran dan sambungan.')}b.disabled=false};
function gelombang(s){C.fillStyle='#1e2230';C.fillRect(0,0,200,200);const w=200/s.length;[...s].forEach((v,i)=>{C.fillStyle=i?'#38bdf8':'#8b93ad';C.fillRect(i*w+8,195-v*185,w-16,v*185+2)})}
// Gelung lukisan: game.js memberi mula() dan lukis(dt)
let akhir=0;$('p').onclick=()=>{mula();say('Main!')};
requestAnimationFrame(function f(t){const d=Math.min(50,t-akhir)/16.67;akhir=t;lukis(d);requestAnimationFrame(f)});
const tulis=(t,x,y,s=28,a='left')=>{G.fillStyle='#fff';G.textAlign=a;G.font='bold '+s+'px system-ui,sans-serif';G.fillText(t,x,y)},latar=(w='#1e2230')=>{G.fillStyle=w;G.fillRect(0,0,900,675)};
