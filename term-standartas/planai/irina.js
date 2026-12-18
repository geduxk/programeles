// term.lt plano fono piešėjas (naršyklėje, schemos puslapyje). Iš originalaus plano PNG paima sienas ir piešia švarų foną kaip algimantas.
window.RENDER=async(cfg)=>{
const b=await fetch(cfg.url).then(r=>r.blob());const im=await createImageBitmap(b);const W=im.width,H=im.height;
const c0=document.createElement('canvas');c0.width=W;c0.height=H;const x0=c0.getContext('2d');x0.drawImage(im,0,0);const d=x0.getImageData(0,0,W,H).data;
const wall=new Uint8Array(W*H);for(let i=0;i<W*H;i++)if(cfg.cls(d[i*4],d[i*4+1],d[i*4+2])==1)wall[i]=1;
for(const [rx,ry,rw,rh] of (cfg.eraseWall||[]))for(let y=ry;y<ry+rh;y++)for(let x=rx;x<rx+rw;x++)wall[y*W+x]=0;
for(const [rx,ry,rw,rh] of (cfg.solid||[]))for(let y=ry;y<ry+rh;y++)for(let x=rx;x<rx+rw;x++)wall[y*W+x]=1;
const vt=new Uint16Array(W*H),ht=new Uint16Array(W*H);
for(let x=0;x<W;x++){let y=0;while(y<H){if(!wall[y*W+x]){y++;continue}let e=y;while(e<H&&wall[e*W+x])e++;for(let k=y;k<e;k++)vt[k*W+x]=e-y;y=e}}
for(let y=0;y<H;y++){let x=0;while(x<W){if(!wall[y*W+x]){x++;continue}let e=x;while(e<W&&wall[y*W+e])e++;for(let k=x;k<e;k++)ht[y*W+k]=e-x;x=e}}
// langai: tarpai storose išorinėse sienose
const glass=new Uint8Array(W*H);const T0=cfg.tmin||12,T1=cfg.tmax||32,G0=cfg.gmin||10,G1=cfg.gmax||150;
for(let y=0;y<H;y++){let last=-1;for(let x=0;x<W;x++){if(wall[y*W+x]){if(last>=0&&x-last-1>=G0&&x-last-1<=G1){const a=vt[y*W+last],bb=vt[y*W+x];if(a>=T0&&a<=T1&&bb>=T0&&bb<=T1)for(let k=last+1;k<x;k++)glass[y*W+k]=1}last=x}}}
for(let x=0;x<W;x++){let last=-1;for(let y=0;y<H;y++){if(wall[y*W+x]){if(last>=0&&y-last-1>=G0&&y-last-1<=G1){const a=ht[last*W+x],bb=ht[y*W+x];if(a>=T0&&a<=T1&&bb>=T0&&bb<=T1)for(let k=last+1;k<y;k++)glass[k*W+x]=1}last=y}}}
// vidaus durys: tarpai plonose sienose
const door=new Uint8Array(W*H);
if(cfg.autoDoors){
for(let y=0;y<H;y++){let last=-1;for(let x=0;x<W;x++){if(wall[y*W+x]){if(last>=0&&x-last-1>=22&&x-last-1<=75){const a=vt[y*W+last],bb=vt[y*W+x];if(a>=3&&a<=10&&bb>=3&&bb<=10)for(let k=last+1;k<x;k++)door[y*W+k]=1}last=x}}}
for(let x=0;x<W;x++){let last=-1;for(let y=0;y<H;y++){if(wall[y*W+x]){if(last>=0&&y-last-1>=22&&y-last-1<=75){const a=ht[last*W+x],bb=ht[y*W+x];if(a>=3&&a<=10&&bb>=3&&bb<=10)for(let k=last+1;k<y;k++)door[k*W+x]=2}last=y}}}}
for(const [rx,ry,rw,rh] of (cfg.noDoor||[]))for(let y=ry;y<ry+rh;y++)for(let x=rx;x<rx+rw;x++)door[y*W+x]=0;
for(const [cx,cy,rr] of (cfg.noGlass||[]))for(let y=cy-rr;y<=cy+rr;y++)for(let x=cx-rr;x<=cx+rr;x++)if((x-cx)**2+(y-cy)**2<=rr*rr)glass[y*W+x]=0;
for(const [rx,ry,rw,rh] of (cfg.noGlassRect||[]))for(let y=ry;y<ry+rh;y++)for(let x=rx;x<rx+rw;x++)glass[y*W+x]=0;
for(const [rx,ry,rw,rh] of (cfg.gates||[]))for(let y=ry;y<ry+rh;y++)for(let x=rx;x<rx+rw;x++)glass[y*W+x]=0;
for(const [rx,ry,rw,rh] of (cfg.addGlass||[]))for(let y=ry;y<ry+rh;y++)for(let x=rx;x<rx+rw;x++)if(!wall[y*W+x])glass[y*W+x]=1;
for(const dd of (cfg.doors||[]))for(const [rx,ry,rw,rh] of dd.clear)for(let y=ry;y<ry+rh;y++)for(let x=rx;x<rx+rw;x++)glass[y*W+x]=0;
const comps=(M,val)=>{const seen=new Uint8Array(W*H),out=[];for(let i=0;i<W*H;i++){if(!M[i]||seen[i]||(val&&M[i]!=val))continue;let st=[i],xa=W,ya=H,xb=0,yb=0,n=0;seen[i]=1;while(st.length){const j=st.pop();n++;const x=j%W,y=(j/W)|0;if(x<xa)xa=x;if(x>xb)xb=x;if(y<ya)ya=y;if(y>yb)yb=y;for(const k of [j-1,j+1,j-W,j+W])if(k>=0&&k<W*H&&M[k]&&!seen[k]&&(!val||M[k]==val)){seen[k]=1;st.push(k)}}if(n>20)out.push([xa,ya,xb-xa+1,yb-ya+1,n])}return out};
const ded=a=>{const o=[];for(const r of a){const m=o.find(q=>Math.abs(q[0]-r[0])<8&&Math.abs(q[1]-r[1])<8);if(m){const x1=Math.max(m[0]+m[2],r[0]+r[2]),y1=Math.max(m[1]+m[3],r[1]+r[3]);m[0]=Math.min(m[0],r[0]);m[1]=Math.min(m[1],r[1]);m[2]=x1-m[0];m[3]=y1-m[1]}else o.push(r.slice())}return o};const WIN=comps(glass),DH=ded(comps(door,1)),DV=ded(comps(door,2));window.DOORS=[DH,DV];window.WINS=WIN;
const ox=cfg.cx0,oy=cfg.cy0,cw=cfg.cx1-ox,ch=cfg.cy1-oy;const S=2;const C=document.createElement('canvas');C.width=cw*S;C.height=ch*S;const g=C.getContext('2d');g.scale(S,S);g.translate(-ox,-oy);
g.fillStyle='#eef2f6';g.fillRect(ox,oy,cw,ch);g.fillStyle='#dbe3ec';for(let yy=oy;yy<oy+ch;yy+=24)for(let xx=ox;xx<ox+cw;xx+=24)g.fillRect(xx,yy,1.5,1.5);
const mk=(w,h,f)=>{const p=document.createElement('canvas');p.width=w;p.height=h;f(p.getContext('2d'));return g.createPattern(p,'repeat')};
const P={tile:mk(14,14,q=>{q.fillStyle='#eef4f8';q.fillRect(0,0,14,14);q.strokeStyle='#d6e0ea';q.beginPath();q.moveTo(0,13.5);q.lineTo(14,13.5);q.moveTo(13.5,0);q.lineTo(13.5,14);q.stroke()}),
conc:mk(20,20,q=>{q.fillStyle='#eceeef';q.fillRect(0,0,20,20);q.fillStyle='#dfe2e5';q.fillRect(3,5,1,1);q.fillRect(13,14,1,1);q.fillRect(9,2,1,1)}),
wood:mk(28,7,q=>{q.fillStyle='#f6f1ea';q.fillRect(0,0,28,7);q.strokeStyle='#ece4d8';q.beginPath();q.moveTo(0,6.5);q.lineTo(28,6.5);q.moveTo(14,0);q.lineTo(14,7);q.stroke()}),
deck:mk(60,10,q=>{q.fillStyle='#d9b98f';q.fillRect(0,0,60,10);q.strokeStyle='#b8946a';q.lineWidth=1;q.beginPath();q.moveTo(0,9.5);q.lineTo(60,9.5);q.moveTo(30,0);q.lineTo(30,10);q.stroke()}),
pave:mk(20,10,q=>{q.fillStyle='#d6d3cd';q.fillRect(0,0,20,10);q.strokeStyle='#b9b5ad';q.beginPath();q.moveTo(0,9.5);q.lineTo(20,9.5);q.moveTo(10,0);q.lineTo(10,5);q.moveTo(0,5);q.lineTo(20,5);q.moveTo(0,0);q.lineTo(0,10);q.stroke();q.beginPath();q.moveTo(5,5);q.lineTo(5,10);q.moveTo(15,5);q.lineTo(15,10);q.stroke()}),
roof:mk(16,12,q=>{q.fillStyle='#c3cbd6';q.fillRect(0,0,16,12);q.strokeStyle='#aab4c2';q.lineWidth=1.5;q.beginPath();q.moveTo(0,11);q.lineTo(16,11);q.stroke();q.strokeStyle='#b8c1cd';q.lineWidth=1;q.beginPath();q.moveTo(8,0);q.lineTo(8,11);q.stroke()}),
glassroof:mk(16,16,q=>{q.fillStyle='#c7d9e8';q.fillRect(0,0,16,16);q.strokeStyle='#a8c1d6';q.beginPath();q.moveTo(0,15.5);q.lineTo(16,15.5);q.stroke()})};
for(const a of (cfg.outside||[])){g.fillStyle=P[a.kind];for(const q of a.rects){g.fillRect(q[0],q[1],q[2],q[3]);if(a.edge){g.strokeStyle=a.edge;g.lineWidth=2;g.strokeRect(q[0]+1,q[1]+1,q[2]-2,q[3]-2)}}}
for(const r of cfg.rooms){g.fillStyle=P[r.kind];for(const q of r.rects)g.fillRect(q[0],q[1],q[2],q[3])}
for(const [sx,sy,sw,sh,step] of (cfg.stairs||[])){g.save();g.shadowColor='rgba(15,23,42,.18)';g.shadowBlur=4;g.shadowOffsetY=2;g.fillStyle='#ede3d3';g.fillRect(sx,sy,sw,sh);g.restore();g.strokeStyle='#b49f83';g.lineWidth=1.2;g.beginPath();for(let y=sy+step;y<sy+sh;y+=step){g.moveTo(sx,y+.5);g.lineTo(sx+sw,y+.5)}g.stroke();g.strokeStyle='#8a7a64';g.lineWidth=1.6;g.strokeRect(sx+.8,sy+.8,sw-1.6,sh-1.6);const cx=sx+sw/2;g.strokeStyle='#64748b';g.lineWidth=1.6;g.beginPath();g.moveTo(cx,sy+sh-10);g.lineTo(cx,sy+12);g.moveTo(cx-6,sy+20);g.lineTo(cx,sy+12);g.lineTo(cx+6,sy+20);g.stroke()}
if(cfg.extra)cfg.extra(g);
const mc=document.createElement('canvas');mc.width=W;mc.height=H;const mx=mc.getContext('2d');const md=mx.createImageData(W,H);for(let i=0;i<W*H;i++){if(wall[i]){md.data[i*4]=71;md.data[i*4+1]=85;md.data[i*4+2]=105;md.data[i*4+3]=255}}mx.putImageData(md,0,0);
g.imageSmoothingEnabled=false;g.save();g.shadowColor='rgba(15,23,42,.35)';g.shadowBlur=5;g.shadowOffsetX=2;g.shadowOffsetY=3;g.drawImage(mc,0,0);g.restore();
// langai kaip algimantas: gradientas, rėmas, balta skersinė linija
const WG=cfg.windows?cfg.windows:WIN.map(r=>[r.slice(0,4)]);
for(const grp of WG){const U=[Math.min(...grp.map(r=>r[0])),Math.min(...grp.map(r=>r[1])),Math.max(...grp.map(r=>r[0]+r[2])),Math.max(...grp.map(r=>r[1]+r[3]))];const GU=g.createLinearGradient(U[0],U[1],U[2],U[3]);GU.addColorStop(0,'#e0f2fe');GU.addColorStop(1,'#93c5fd');for(const [x,y,w,h] of grp){const gr=grp.length>1?GU:g.createLinearGradient(x,y,x+w,y+h);if(grp.length==1){gr.addColorStop(0,'#e0f2fe');gr.addColorStop(1,'#93c5fd')}g.fillStyle=gr;g.fillRect(x,y,w,h)}
for(const [x,y,w,h] of grp){g.strokeStyle='#475569';g.lineWidth=1.5;g.strokeRect(x+.75,y+.75,w-1.5,h-1.5)}
for(let i=0;i<grp.length;i++)for(let j=i+1;j<grp.length;j++){const a=grp[i],b=grp[j];const x0=Math.max(a[0],b[0]),y0=Math.max(a[1],b[1]),x1=Math.min(a[0]+a[2],b[0]+b[2]),y1=Math.min(a[1]+a[3],b[1]+b[3]);if(x1>x0&&y1>y0){const ux0=Math.min(a[0],b[0]),uy0=Math.min(a[1],b[1]),ux1=Math.max(a[0]+a[2],b[0]+b[2]),uy1=Math.max(a[1]+a[3],b[1]+b[3]);const l=x0>ux0?x0-1:x0+1.5,t=y0>uy0?y0-1:y0+1.5,r=x1<ux1?x1+1:x1-1.5,bt=y1<uy1?y1+1:y1-1.5;g.fillStyle=GU;g.fillRect(l,t,r-l,bt-t)}}
let I=null;if(grp.length==2){const a=grp[0],b=grp[1];const x0=Math.max(a[0],b[0]),y0=Math.max(a[1],b[1]),x1=Math.min(a[0]+a[2],b[0]+b[2]),y1=Math.min(a[1]+a[3],b[1]+b[3]);if(x1>x0&&y1>y0)I=[(x0+x1)/2,(y0+y1)/2]}
g.strokeStyle='#fff';g.lineWidth=1.5;g.lineCap='square';g.beginPath();for(const [x,y,w,h] of grp){if(w>h){const cy=I?I[1]:y+h/2;let a0=x,a1=x+w;if(I){if(Math.abs(I[0]-x)<Math.abs(I[0]-(x+w)))a0=I[0];else a1=I[0]}g.moveTo(a0,cy);g.lineTo(a1,cy)}else{const cx=I?I[0]:x+w/2;let a0=y,a1=y+h;if(I){if(Math.abs(I[1]-y)<Math.abs(I[1]-(y+h)))a0=I[1];else a1=I[1]}g.moveTo(cx,a0);g.lineTo(cx,a1)}}g.stroke();g.lineCap='butt'}
for(const [x,y,w,h] of (cfg.columns||[])){g.save();g.shadowColor='rgba(15,23,42,.35)';g.shadowBlur=4;g.shadowOffsetX=1.5;g.shadowOffsetY=2;g.fillStyle='#64748b';g.fillRect(x,y,w,h);g.restore();g.strokeStyle='#334155';g.lineWidth=1.5;g.strokeRect(x+.75,y+.75,w-1.5,h-1.5)}
for(const [x1,y1,x2,y2,lw] of (cfg.lines||[])){g.strokeStyle='#475569';g.lineWidth=lw;g.lineCap='square';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.lineCap='butt'}
// durys kaip algimantas
const dr=(cx,cy,r,a0,a1,ccw)=>{const R0=a0*Math.PI/180,R1=a1*Math.PI/180;g.fillStyle='rgba(148,163,184,.12)';g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r,R0,R1,ccw);g.closePath();g.fill();g.strokeStyle='#94a3b8';g.lineWidth=1;g.setLineDash([3,3]);g.beginPath();g.arc(cx,cy,r,R0,R1,ccw);g.stroke();g.setLineDash([]);g.strokeStyle='#64748b';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+r*Math.cos(R1),cy+r*Math.sin(R1));g.stroke();g.lineCap='butt'};
const fl=cfg.flipDoor||[];const isF=(x,y)=>fl.some(([a,b2,c,d2])=>x>=a&&x<=a+c&&y>=b2&&y<=b2+d2);
for(const [x,y,w,h] of DH){if(w<18)continue;const cy=y+h/2;if(isF(x,y))dr(x,cy,w,0,90,false);else dr(x,cy,w,0,-90,true)}
for(const [x,y,w,h] of DV){if(h<18)continue;const cx=x+w/2;if(isF(x,y))dr(cx,y,h,90,180,false);else dr(cx,y,h,90,0,true)}
for(const dd of (cfg.doors||[]))for(const [hx,hy,r,a0,a1] of dd.leaves)dr(hx,hy,r,a0,a1,a1<a0);
const blob=await new Promise(r=>C.toBlob(r,'image/png'));return {blob,ox,oy,cw,ch,url:URL.createObjectURL(blob)}};
const R1=[{kind:'wood',rects:[[582,665,108,130],[582,801,108,64]]},{kind:'wood',rects:[[315,704,251,43],[314,744,189,119]]},{kind:'wood',rects:[[313,286,230,185],[281,564,284,48],[281,612,284,91],[313,470,250,94]]},{kind:'wood',rects:[[547,287,197,175]]},{kind:'tile',rects:[[752,287,71,175]]},{kind:'wood',rects:[[585,469,106,197],[691,470,186,45],[830,274,45,189]]},{kind:'tile',rects:[[701,521,60,72],[767,515,43,78],[702,599,109,81]]},{kind:'tile',rects:[[882,287,92,112],[904,399,68,24]]},{kind:'tile',rects:[[702,221,121,53],[702,81,272,133],[830,214,144,60]]},{kind:'conc',rects:[[942,428,31,15],[882,443,91,79],[818,522,154,158]]},{kind:'conc',rects:[[702,688,270,266]]}];
window.CFG1={url:'/files/Untitled.png',cx0:246,cy0:35,cx1:1021,cy1:1016,gmax:-1,
cls:(r,g,b)=>(Math.abs(r-g)<18&&Math.abs(g-b)<22&&r<185&&r>60)?1:0,rooms:R1,
eraseWall:[[288,262,30,24],[286,186,34,34],[291,284,21,142]],columns:[[292,194,18,18]],solid:[[466,954,24,23],[565,556,20,106],[485,262,55,23]],
windows:[[[290,262,96,23],[290,262,23,167]],[[588,263,94,22]],[[259,561,23,141]],[[290,815,23,70],[290,862,117,23]],[[974,319,25,41]],[[973,518,25,119]],[[973,768,25,142]]],
gates:[[745,955,185,20]],
doors:[{clear:[],leaves:[[583,866,49,0,-90],[681,866,49,180,270]]},{clear:[],leaves:[[701,150,48,90,0]]},{clear:[],leaves:[[827,228,41,90,0]]},{clear:[],leaves:[[878,349,41,90,180]]},{clear:[],leaves:[[589,465,44,0,-90]]},{clear:[],leaves:[[576,466,44,90,180]]},{clear:[],leaves:[[708,518,40,0,-90]]},{clear:[],leaves:[[766,519,44,0,-90]]},{clear:[],leaves:[[749,427,35,90,0]]},{clear:[],leaves:[[576,663,42,90,180]]},{clear:[],leaves:[[507,750,39,90,0]]},{clear:[],leaves:[[697,815,50,90,0]]}],
stairs:[[645,517,45,206,13]],outside:[{kind:'deck',rects:[[292,62,388,200]]},{kind:'pave',rects:[[292,876,388,100]]}],
extra:g=>{const gr=g.createRadialGradient(923,130,5,923,130,42);gr.addColorStop(0,'#bae6fd');gr.addColorStop(1,'#38bdf8');g.fillStyle=gr;g.beginPath();g.arc(923,130,41,0,7);g.fill()}};
const R2=[{kind:'wood',rects:[[92,591,281,170]]},{kind:'wood',rects:[[92,465,190,118]]},{kind:'wood',rects:[[388,481,124,450],[290,465,98,118]]},{kind:'tile',rects:[[388,288,125,190]]},{kind:'wood',rects:[[92,288,282,171]]},{kind:'wood',rects:[[92,770,281,162]]}];
window.CFG2={url:'/files/aaaaasss.png',cx0:0,cy0:0,cx1:900,cy1:1085,gmax:-1,
cls:(r,g,b)=>(r>=176&&r<=216&&Math.abs(r-g)<12&&Math.abs(g-b)<14)?1:0,rooms:R2,
eraseWall:[[498,957,40,120],[705,435,100,40],[386,436,127,60],[376,435,10,30]],solid:[[63,265,45,19],[63,265,28,80],[500,4,28,40],[439,473,76,6]],

windows:[[[91,266,104,18]],[[190,933,110,24]]],
doors:[{clear:[],leaves:[[91,600,78,90,0]]},{clear:[],leaves:[[439,476,71,-145,-55]]},{clear:[],leaves:[[391,933,57,0,-90]]},{clear:[],leaves:[[292,463,46,0,-90]]},{clear:[],leaves:[[286,499,54,90,180]]},{clear:[],leaves:[[290,588,47,0,90]]},{clear:[],leaves:[[380,775,52,90,0]]}],
stairs:[[462,550,50,228,14]],outside:[{kind:'roof',rects:[[529,4,364,1074]],edge:'#64748b'},{kind:'roof',rects:[[63,4,437,258]],edge:'#64748b'},{kind:'deck',rects:[[6,552,56,243]],edge:'#94a3b8'},{kind:'glassroof',rects:[[244,957,284,120]],edge:'#64748b'}]};
window.UP=async(nid,res,name)=>{const u='/admin.php?e=0&mid=20:admin-schemes&page=0&nid='+nid;const t=await fetch(u).then(r=>r.text());const dd=new DOMParser().parseFromString(t,'text/html');const f=[...dd.querySelectorAll('form')].find(f=>f.querySelector('[name=scheme_css]'));const fd=new FormData(f);fd.set('scheme_backgroundupload',res.blob,name);fd.set('bg_width',String(res.cw));fd.set('bg_height',String(res.ch));fd.set('edit','Išsaugoti');await fetch(u,{method:'POST',body:fd});const c=new DOMParser().parseFromString(await fetch(u).then(r=>r.text()),'text/html');return nid+': '+c.querySelector('[name=scheme_background]').value};
window.SHOW=()=>{let ov=document.getElementById('ovl');if(!ov){ov=document.createElement('div');ov.id='ovl';ov.style.cssText='position:fixed;inset:0;z-index:999999;background:#fff;overflow:auto;display:flex;gap:8px';document.body.appendChild(ov)}ov.innerHTML='<img src="'+RES1.url+'" style="height:100vh"><img src="'+RES2.url+'" style="height:100vh">'};
