// ===== UBAH DI SINI =====
const KELAJUAN = 4;              // kelajuan halangan
const NYAWA = 3;
const YAKIN = 0.75;              // AI mesti sekurang-kurangnya 75% yakin
const WARNA = "#34d399";         // warna watak
const PADANAN = {                // "nama kelas": "gerakan"
  // "Tepuk": "lompat",
};
// ========================
const GERAKAN={lompat:'Lompat',diam:'Diam'},TEKA={lompat:/^(?!.*(background|noise|bising|senyap|diam|latar)).+/i};
let Y=0,V=0,H=[],pts=0,nyawa=0,sakit=0,jarak=0,tamat=false;
function mula(){Y=V=0;H=[];pts=0;nyawa=NYAWA;sakit=0;jarak=120;tamat=false}
function bilaTukar(a){if(a==='lompat'&&Y===0)V=13.5}
function lukis(d){latar('#172033');if(Y>0||V>0){Y+=V*d;V-=.36*d;if(Y<=0){Y=0;V=0}}sakit=Math.max(0,sakit-d);
 if(nyawa>0){jarak-=d;if(jarak<=0){H.push({x:940});jarak=150+Math.random()*90}for(const h of H){h.x-=KELAJUAN*1.5*d;if(!h.kena&&!sakit&&Math.abs(h.x-190)<48&&Y<52){h.kena=1;nyawa--;sakit=60;if(!nyawa){tamat=true;say('Tamat. Tekan Main untuk cuba lagi.')}}if(!h.ok&&!h.kena&&h.x<120){h.ok=1;pts++}}H=H.filter(h=>h.x>-50)}
 G.fillStyle='#3b4259';G.fillRect(0,560,900,115);G.fillStyle='#fb7185';for(const h of H){G.beginPath();G.moveTo(h.x-26,560);G.lineTo(h.x,498);G.lineTo(h.x+26,560);G.fill()}
 if(!sakit||Math.floor(sakit/6)%2){const y=560-Y;G.fillStyle=WARNA;G.beginPath();G.roundRect(158,y-70,64,70,16);G.fill();G.fillStyle='#172033';G.beginPath();G.arc(196,y-46,6,0,7);G.arc(212,y-46,6,0,7);G.fill()}
 tulis('Markah '+pts+'    Nyawa '+nyawa,24,44);if(tamat)tulis('Markah akhir: '+pts,450,330,56,'center')}
