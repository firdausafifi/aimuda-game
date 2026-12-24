// ===== UBAH DI SINI =====
const MASA = 60;                 // saat
const KELAJUAN = 5;              // kelajuan bakul
const YAKIN = 0.75;              // AI mesti sekurang-kurangnya 75% yakin
const WARNA = "#fb923c";         // warna bakul
const PADANAN = {                // "nama kelas": "gerakan"
  // "Buku merah": "kiri",
};
// ========================
const GERAKAN={kiri:'Gerak kiri',kanan:'Gerak kanan',diam:'Diam'},TEKA={kiri:/kiri|left/i,kanan:/kanan|right/i};
let P=450,S=[],pts=0,masa=0,tamat=false;
function mula(){P=450;S=[];pts=0;masa=MASA;tamat=false}
function lukis(d){latar();if(AI.act==='kiri')P-=KELAJUAN*1.7*d;if(AI.act==='kanan')P+=KELAJUAN*1.7*d;P=Math.max(75,Math.min(825,P));
 if(masa>0){masa-=d/60;if(Math.random()<.018*d)S.push([60+Math.random()*780,-20]);for(const s of S){s[1]+=3.4*d;if(s[1]>585&&s[1]<625&&Math.abs(s[0]-P)<80){pts++;s[1]=999}}S=S.filter(s=>s[1]<700);if(masa<=0){tamat=true;say('Tamat. Tekan Main untuk cuba lagi.')}}
 G.fillStyle='#ffc933';for(const s of S){G.beginPath();for(let i=0;i<10;i++){const r=i%2?11:26,a=i*Math.PI/5-Math.PI/2;G.lineTo(s[0]+r*Math.cos(a),s[1]+r*Math.sin(a))}G.fill()}
 G.fillStyle=WARNA;G.beginPath();G.moveTo(P-75,600);G.lineTo(P+75,600);G.lineTo(P+48,655);G.lineTo(P-48,655);G.fill();tulis('Markah '+pts+'    Masa '+Math.max(0,Math.ceil(masa)),24,44);if(tamat)tulis('Markah akhir: '+pts,450,330,56,'center')}
