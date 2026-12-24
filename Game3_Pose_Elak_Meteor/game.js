// ===== UBAH DI SINI =====
const KELAJUAN = 5;              // kelajuan kapal
const NYAWA = 3;
const YAKIN = 0.75;              // AI mesti sekurang-kurangnya 75% yakin
const WARNA = "#38bdf8";         // warna kapal
const PADANAN = {                // "nama kelas": "gerakan"
  // "Tangan kiri": "kiri",
};
// ========================
const GERAKAN={kiri:'Gerak kiri',kanan:'Gerak kanan',diam:'Diam'},TEKA={kiri:/kiri|left/i,kanan:/kanan|right/i};
const bintang=Array.from({length:60},()=>[Math.random()*900,Math.random()*675,Math.random()*2+1]);let P=450,M=[],pts=0,nyawa=0,sakit=0,tamat=false;
function mula(){P=450;M=[];pts=0;nyawa=NYAWA;sakit=0;tamat=false}
function lukis(d){latar();G.fillStyle='#8b93ad';for(const s of bintang){s[1]=(s[1]+s[2]*d*.5)%675;G.fillRect(s[0],s[1],s[2],s[2])}
 if(AI.act==='kiri')P-=KELAJUAN*1.9*d;if(AI.act==='kanan')P+=KELAJUAN*1.9*d;P=Math.max(40,Math.min(860,P));sakit=Math.max(0,sakit-d);
 if(nyawa>0){if(Math.random()<.02*d)M.push({x:30+Math.random()*840,y:-30,a:Math.random()*6});for(const m of M){m.y+=(4+Math.min(pts*.12,5))*d;if(!m.kena&&!sakit&&Math.hypot(m.x-P,m.y-600)<52){nyawa--;sakit=60;m.kena=1;m.y=999;if(!nyawa){tamat=true;say('Tamat. Tekan Main untuk cuba lagi.')}}else if(m.y>700&&!m.kena&&!m.ok){m.ok=1;pts++}}M=M.filter(m=>m.y<=700)}
 for(const m of M){G.fillStyle='#f43f5e';G.beginPath();for(let i=0;i<9;i++){const r=i%2?24:30,a=m.a+i*Math.PI*2/9;G.lineTo(m.x+r*Math.cos(a),m.y+r*Math.sin(a))}G.fill();G.fillStyle='#9f1239';G.beginPath();G.arc(m.x-7,m.y-5,6,0,7);G.arc(m.x+9,m.y+7,4,0,7);G.fill()}
 if(!sakit||Math.floor(sakit/6)%2){G.fillStyle=WARNA;G.beginPath();G.moveTo(P,560);G.lineTo(P+36,632);G.lineTo(P,616);G.lineTo(P-36,632);G.fill();G.fillStyle='#fff';G.beginPath();G.arc(P,596,8,0,7);G.fill()}
 tulis('Markah '+pts+'    Nyawa '+nyawa,24,44);if(tamat)tulis('Markah akhir: '+pts,450,330,56,'center')}
