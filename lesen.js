// Liest den Fahrzeugschein auf dem Gerät. Läuft als Worker, es wird nichts hochgeladen.
// Modelle: PP-OCRv6 (PaddleOCR, Apache 2.0), auf lateinische Zeichen gekürzt. Rechenwerk: ONNX Runtime Web (MIT)
importScripts('ort.wasm.min.js');
const LS={z:['',..." !\"#%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]_abcdefghijklmnopqrstuvwxyz²³°´`ÄÖÜäöüßÉÈÁÀÇéèáàçëïôøåæšžčć€§–"]};
// Bild: {d: RGBA, w, h}. Verkleinern durch Mitteln
function mini(b,W,H){const o=new Float32Array(3*W*H),sx=b.w/W,sy=b.h/H,N=W*H,M=[.485,.456,.406],S=[.229,.224,.225];
  for(let y=0;y<H;y++){const y0=y*sy|0,y1=Math.max(y0+1,Math.min(b.h,(y+1)*sy|0));for(let x=0;x<W;x++){const x0=x*sx|0,x1=Math.max(x0+1,Math.min(b.w,(x+1)*sx|0));let r=0,g=0,l=0,n=0;for(let j=y0;j<y1;j++)for(let i=x0,p=(j*b.w+x0)*4;i<x1;i++,p+=4){r+=b.d[p];g+=b.d[p+1];l+=b.d[p+2];n++}const q=y*W+x;o[q]=(l/n/255-M[0])/S[0];o[N+q]=(g/n/255-M[1])/S[1];o[2*N+q]=(r/n/255-M[2])/S[2]}}return o}
function huelle(P){P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const k=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),h=[];for(const s of[P,[...P].reverse()]){const n=h.length;for(const p of s){while(h.length>=n+2&&k(h[h.length-2],h[h.length-1],p)<=0)h.pop();h.push(p)}h.pop()}return h}
function rechteck(H,w){const c=Math.cos(w),s=Math.sin(w);let a=1e9,b=-1e9,d=1e9,e=-1e9;for(const[x,y]of H){const u=x*c+y*s,v=y*c-x*s;a=Math.min(a,u);b=Math.max(b,u);d=Math.min(d,v);e=Math.max(e,v)}const u=(a+b)/2,v=(d+e)/2;return{x:u*c-v*s,y:u*s+v*c,w:b-a,h:e-d,a:w}}
function minRect(H){let m=null;for(let i=0;i<H.length;i++){const a=H[i],b=H[(i+1)%H.length],r=rechteck(H,Math.atan2(b[1]-a[1],b[0]-a[0]));if(!m||r.w*r.h<m.w*m.h)m=r}if(m.h>m.w){[m.w,m.h]=[m.h,m.w];m.a+=Math.PI/2}while(m.a>Math.PI/2)m.a-=Math.PI;while(m.a<=-Math.PI/2)m.a+=Math.PI;return m}
async function zeilen(b,L=1600){const k=Math.min(1,L/Math.max(b.w,b.h)),W=Math.max(32,Math.round(b.w*k/32)*32),H=Math.max(32,Math.round(b.h*k/32)*32);
  const r=await LS.det.run({x:new ort.Tensor('float32',mini(b,W,H),[1,3,H,W])}),P=Object.values(r)[0].data,S=new Uint8Array(W*H),Z=[],st=[];
  for(let i=0;i<W*H;i++)if(!S[i]&&P[i]>.3){st.push(i);S[i]=1;let n=0,su=0;const ro=new Map;while(st.length){const q=st.pop(),x=q%W,y=q/W|0;n++;su+=P[q];const z=ro.get(y);if(!z)ro.set(y,[x,x]);else{if(x<z[0])z[0]=x;if(x>z[1])z[1]=x}for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){const X=x+dx,Y=y+dy,t=Y*W+X;if(X>=0&&Y>=0&&X<W&&Y<H&&!S[t]&&P[t]>.3){S[t]=1;st.push(t)}}}
    if(n<8||su/n<.45)continue;const pk=[];for(const[y,[p,q]]of ro)pk.push([p,y],[q+1,y],[p,y+1],[q+1,y+1]);Z.push({H:huelle(pk),p:su/n,n})}
  const sx=b.w/W,sy=b.h/H;
  for(const z of Z){z.H=z.H.map(([x,y])=>[x*sx,y*sy]);Object.assign(z,minRect(z.H))}
  // gemeinsame Leserichtung aus den langen Zeilen; kurze Kästchen übernehmen sie
  let c=0,s=0;for(const z of Z)if(z.w>z.h*3){c+=Math.cos(2*z.a)*z.w;s+=Math.sin(2*z.a)*z.w}const A=Math.atan2(s,c)/2,lang=Z.filter(z=>z.w>z.h*3&&Math.abs(wd(z.a,A))<.35);
  for(const z of Z){if(!(z.w>z.h*3&&Math.abs(wd(z.a,A))<.35)){let g=0,w=0;for(const l of lang){const e=1/(1+Math.hypot(l.x-z.x,l.y-z.y)**2);g+=e*wd(l.a,A);w+=e}Object.assign(z,rechteck(z.H,A+(w?g/w:0)))}
    z.a=A+wd(z.a,A);const d=z.w*z.h*1.7/(2*(z.w+z.h));z.w+=2*d;z.h+=2*d;delete z.H}
  return{Z,A}}
const wd=(a,b)=>{let d=a-b;while(d>Math.PI/2)d-=Math.PI;while(d<=-Math.PI/2)d+=Math.PI;return d};
// Ausschnitt lesen. f(u,v) → Bildpunkt, u,v in 0…1
function schnitt(b,f,W,H=48){const o=new Uint8ClampedArray(W*H*3),[ax,ay]=f(.5,.5),[bx,by]=f(.5+1/W,.5),[cx,cy]=f(.5,.5+1/H),n=Math.max(1,Math.min(5,Math.round(Math.max(Math.hypot(bx-ax,by-ay),Math.hypot(cx-ax,cy-ay)))));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){let R=0,G=0,B=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++){let[X,Y]=f((x+(i+.5)/n)/W,(y+(j+.5)/n)/H);X=Math.min(b.w-1.001,Math.max(0,X-.5));Y=Math.min(b.h-1.001,Math.max(0,Y-.5));const x0=X|0,y0=Y|0,u=X-x0,v=Y-y0,p=(y0*b.w+x0)*4,q=p+b.w*4,a=(1-u)*(1-v),c=u*(1-v),d=(1-u)*v,e=u*v,D=b.d;R+=D[p]*a+D[p+4]*c+D[q]*d+D[q+4]*e;G+=D[p+1]*a+D[p+5]*c+D[q+1]*d+D[q+5]*e;B+=D[p+2]*a+D[p+6]*c+D[q+2]*d+D[q+6]*e}const t=(y*W+x)*3,m=n*n;o[t]=R/m;o[t+1]=G/m;o[t+2]=B/m}
  return{d:o,w:W,h:H}}
async function lies(s,pad=0){const W=Math.max(s.w,pad),N=W*48,t=new Float32Array(3*N);for(let y=0;y<48;y++)for(let x=0;x<s.w;x++){const p=(y*s.w+x)*3,q=y*W+x;t[q]=s.d[p+2]/127.5-1;t[N+q]=s.d[p+1]/127.5-1;t[2*N+q]=s.d[p]/127.5-1}
  const r=Object.values(await LS.rec.run({x:new ort.Tensor('float32',t,[1,3,48,W])}))[0];return{P:r.data,T:r.dims[1],C:r.dims[2],W,w:s.w}}
// Buchstabenfolge aus den Wahrscheinlichkeiten; nur = erlaubte Zeichen
const NURI={};function nurI(nur){return NURI[nur]??=[0,...[...nur].map(c=>LS.z.indexOf(c)).filter(i=>i>0)]}
function dekod(r,nur){const{P,T,C}=r,I=nur&&nurI(nur),Z=[];let l=0,su=0,n=0;for(let t=0;t<T;t++){const o=t*C;let m=0,v=-1;if(I){for(const i of I)if(P[o+i]>v){v=P[o+i];m=i}}else for(let i=0;i<C;i++)if(P[o+i]>v){v=P[o+i];m=i}
    if(m&&m!=l){Z.push({c:LS.z[m],t,p:v,x:(t+.5)/T*r.W/r.w});su+=v;n++}else if(m&&Z.length&&v>Z[Z.length-1].p){Z[Z.length-1].p=v}l=m}
  return{t:Z.map(z=>z.c).join(''),Z,p:n?Z.reduce((a,z)=>a+z.p,0)/n:0}}
const ausKasten=(z,um)=>{const a=z.a+(um?Math.PI:0),c=Math.cos(a),s=Math.sin(a);return(u,v)=>[z.x+(u-.5)*z.w*c-(v-.5)*z.h*s,z.y+(u-.5)*z.w*s+(v-.5)*z.h*c]};
const breit=(w,h)=>Math.max(16,Math.min(1200,Math.round(48*w/h/8)*8));
// Fahrzeugschein (Zulassungsbescheinigung Teil I): amtliches Formular nach Anlage 6 FZV, Maße in mm
// Feld: [Zeile, x des Wertes, x Ende, Art, Zeilen]
const ZY=4.47,ZP=4.24,GROSS='ABCDEFGHIJKLMNOPQRSTUVWXYZ',ZIF='0123456789',FINZ='ABCDEFGHJKLMNPRSTUVWXYZ0123456789',ALLE=GROSS+'ÄÖÜ'+ZIF+' .,-/*+&()\':;',KLEIN='abcdefghijklmnopqrstuvwxyzäöüß';
const ART={datum:[/^\d{2}\.\d{2}\.\d{4}$/,ZIF+'.'],hsn:[/^\d{4}$/,ZIF],tsn:[/^[A-Z0-9]{3}[0-9]{5}[0-9X]?$/,GROSS+ZIF],kl:[/^[A-Z0-9]{1,4}$/,GROSS+ZIF],fin:[/^[A-HJ-NPR-Z0-9]{17}$/,FINZ],pz:[/^[0-9X-]$/,ZIF+'X-'],txt:[/^.{2,}$/,ALLE],sprit:[/^(BENZIN|DIESEL|ELEKTRO|HYBR|WASSERST|ERDGAS|FL[ÜU]SS|PLUG|VIELST|WANKEL|LPG|CNG|SUPER)/,ALLE],euro:[/^(EURO|\d{2,4}\/\d)/,ALLE],
 z4:[/^\d{4}$/,ZIF],code:[/^[0-9A-Z]{4}$/,GROSS+ZIF],zahl:[/^(\d{1,6}([-\/]\d{1,6})?|-)$/,ZIF+'-'],kw:[/^\d{1,4}\/(\d{3,5}|-)$/,ZIF+'/-'],reif:[/^\d{3}\/\d{2}[A-Z]{0,2}R\d{2}/,ZIF+'RZVWHTYSQPXLC/ ()'],farbe:[/^[A-ZÄÖÜ\/ ]{3,}$/,GROSS+'ÄÖÜ/- '],ziff:[/^[0-9-]$/,ZIF+'-'],k:[/^(E\d{1,2}\*|[A-Z]\d{3,4}\*?)/i,ALLE+'e'],e1:[/^[A-Z-]$/,GROSS+'-'],zb2:[/^[A-Z]{2}\d{6}$/,GROSS+ZIF]};
const ZF={B:[0,66,93.8,'datum'],'2.1':[0,96.5,109.2,'hsn'],'2.2':[0,111.7,134.7,'tsn'],J:[1,66,99,'kl'],4:[1,101.6,134.7,'kl'],E:[2,66,119.5,'fin'],3:[2,122,134.7,'pz'],'D.1':[3,66,134.7,'txt'],'D.2':[4,66,134.7,'txt',4],'D.3':[8,66,134.7,'txt'],2:[9,66,134.7,'txt'],5:[10,66,134.7,'txt',2],'V.9':[12,66,134.7,'euro'],14:[13,66,134.7,'euro'],'P.3':[14,66,134.7,'sprit'],10:[15,66,86.4,'z4'],'14.1':[15,89,109.2,'code'],'P.1':[15,111.7,134.7,'zahl'],22:[16,66,210,'txt',7],
 L:[0,139.7,149.8,'zahl'],9:[0,152.3,162.6,'zahl'],'P.2':[0,165.2,193,'kw'],T:[0,195.7,210,'zahl'],18:[1,139.7,172.9,'zahl'],19:[1,175.3,210,'zahl'],20:[2,139.7,172.9,'zahl'],G:[2,175.3,210,'zahl'],12:[3,139.7,157.5,'zahl'],13:[3,160,182.8,'zahl'],Q:[3,185.5,210,'zahl'],'V.7':[4,139.7,157.5,'zahl'],'F.1':[4,160,182.8,'zahl'],'F.2':[4,185.5,210,'zahl'],'7.1':[5,139.7,157.5,'zahl'],'7.2':[5,160,182.8,'zahl'],'7.3':[5,185.5,210,'zahl'],'8.1':[6,139.7,157.5,'zahl'],'8.2':[6,160,182.8,'zahl'],'8.3':[6,185.5,210,'zahl'],'U.1':[7,139.7,157.5,'zahl'],'U.2':[7,160,182.8,'zahl'],'U.3':[7,185.5,210,'zahl'],'O.1':[8,139.7,157.5,'zahl'],'O.2':[8,160,180.5,'zahl'],'S.1':[8,183,193,'zahl'],'S.2':[8,195.7,210,'zahl'],'15.1':[9,139.7,210,'reif'],'15.2':[10,139.7,210,'reif'],'15.3':[11,139.7,210,'reif'],R:[12,139.7,180.5,'farbe'],11:[12,183,210,'ziff'],K:[13,139.7,210,'k'],6:[14,139.7,172.9,'datum'],17:[14,175.3,180.5,'e1'],16:[14,183,210,'zb2'],21:[15,139.7,210,'txt']};
const FELD=Object.entries(ZF).map(([k,[r,x,e,a,n=1]])=>({k,r,x,e,a,n,X:x+.8,Y:ZY+ZP*(r+.5)}));
// Stellen, an denen man das Formular erkennt: Muster → mögliche Felder
const ANK=[[/\d{2}\.\d{2}\.\d{4}/g,['B','6']],[/[A-HJ-NPR-Z0-9]{17}/g,['E']],[/\d{2,4}\/\d{4,5}(?![\d*])/g,['P.2']],[/\d{3}\/\d{2} ?Z?R ?\d{2}/g,['15.1','15.2']],[/[eE]\d{1,2}\*\d/g,['K']],[/BENZIN|DIESEL|ELEKTRO|HYBR/gi,['P.3']],[/EURO ?\d/gi,['14','V.9']],[/[A-Z0-9]{3}\d{6}(?!\d)/g,['2.2']],[/(?<![A-Z])[A-Z]{2}\d{6}(?!\d)/g,['16']],[/F[ZL]\. ?Z\. ?PERS/g,['5']],[/SCHWARZ|WEI(SS|ß)|GRAU|BLAU|ROT(?![A-Z])|GR(Ü|UE)N|SILBER|BRAUN|GELB|ORANGE/g,['R']],[/Zulassungsbesch/g,['!T']],[/Amtliches/g,['!A']],[/Name oder/g,['!C1']],[/Vorname/g,['!C2']],[/Anschrift/g,['!C3']]];
const PKT={'!T':[2.3,6.1],'!A':[4.2,44.4],'!C1':[6.6,53],'!C2':[6.6,65.9],'!C3':[6.6,74.5]};for(const f of FELD)PKT[f.k]=[f.X,f.Y];
// Gleichungssystem lösen (kleinste Quadrate)
function loes(A,b,w){const n=A[0].length,M=Array.from({length:n},()=>new Float64Array(n+1));for(let i=0;i<A.length;i++)for(let r=0;r<n;r++){const v=A[i][r]*w[i];if(!v)continue;for(let c=0;c<n;c++)M[r][c]+=v*A[i][c];M[r][n]+=v*b[i]}for(let i=0;i<n;i++)M[i][i]+=1e-9;
  for(let i=0;i<n;i++){let p=i;for(let r=i+1;r<n;r++)if(Math.abs(M[r][i])>Math.abs(M[p][i]))p=r;[M[i],M[p]]=[M[p],M[i]];if(Math.abs(M[i][i])<1e-14)return null;for(let r=0;r<n;r++)if(r!=i){const f=M[r][i]/M[i][i];for(let c=i;c<=n;c++)M[r][c]-=f*M[i][c]}}return M.map((z,i)=>z[n]/z[i])}
const abb=(H,x,y)=>{const w=H[6]*x+H[7]*y+1;return[(H[0]*x+H[1]*y+H[2])/w,(H[3]*x+H[4]*y+H[5])/w]};
const umk=H=>{const[a,b,c,d,e,f,g,h]=H,i=1,A=e*i-f*h,B=c*h-b*i,C=b*f-c*e,D=f*g-d*i,E=a*i-c*g,F=c*d-a*f,G=d*h-e*g,J=b*g-a*h,K=a*e-b*d;return[A/K,B/K,C/K,D/K,E/K,F/K,G/K,J/K]};
// Abbildung mm → Foto aus Punktpaaren [mm x, mm y, px x, px y, Gewicht]; 6 Werte (gerade) oder 8 (schräg). Punkte werden zur Stabilität normiert
function passe(P,voll){const s=105,A=[],b=[],w=[];let mx=0,my=0,q=0;for(const p of P){mx+=p[2];my+=p[3]}mx/=P.length;my/=P.length;for(const p of P)q+=Math.hypot(p[2]-mx,p[3]-my);q=q/P.length||1;
  for(const[x,y,X,Y,g=1]of P){const u=(x-s)/s,v=(y-53)/s,U=(X-mx)/q,V=(Y-my)/q;A.push(voll?[u,v,1,0,0,0,-u*U,-v*U]:[u,v,1,0,0,0],voll?[0,0,0,u,v,1,-u*V,-v*V]:[0,0,0,u,v,1]);b.push(U,V);w.push(g,g)}
  if(voll)for(const i of[6,7]){const z=Array(8).fill(0);z[i]=1;A.push(z);b.push(0);w.push(.02*P.length)}
  const h=loes(A,b,w);if(!h)return null;const[a,B,c,d,e,f,g=0,k=0]=h,m=(o,r)=>[o[0]*q+mx*g,o[1]*q+mx*k,o[2]*q+mx];const X=[a*q+mx*g,B*q+mx*k,c*q+mx],Y=[d*q+my*g,e*q+my*k,f*q+my],Z=[g,k,1],N=z=>[z[0]/s,z[1]/s,z[2]-z[0]-z[1]*53/s],x=N(X),y=N(Y),z=N(Z);return[x[0]/z[2],x[1]/z[2],x[2]/z[2],y[0]/z[2],y[1]/z[2],y[2]/z[2],z[0]/z[2],z[1]/z[2]]}
const eng=t=>t.replace(/\s+/g,'').toUpperCase();
// Wo liegt das Formular im Foto? L: gelesene Zeilen {t, Z, z (Kasten), um}
function finde(L,A){const S=[],K=[];
  for(const l of L){const a=l.z.a+(l.um?Math.PI:0),c=Math.cos(a),s=Math.sin(a),pos=x=>[l.z.x+(x-.5)*l.z.w*c,l.z.y+(x-.5)*l.z.w*s],h=l.z.h;const w=l.Z.length>1?(l.Z[l.Z.length-1].x-l.Z[0].x)/(l.Z.length-1):.5*48/l.z.w*.5;
    const t=l.Z.map(z=>z.c).join('');for(const[re,f]of ANK)for(const m of t.matchAll(re)){const i=m.index;S.push({p:pos(Math.max(0,l.Z[i].x-w/2)),f,h,t:m[0]})}
    // jeder Eintrag als mögliches Feld, getrennt an größeren Lücken
    let i=0;const Z=l.Z;for(let j=1;j<=Z.length;j++)if(j==Z.length||Z[j].x-Z[j-1].x>w*2.6){const u=Z.slice(i,j);K.push({p:pos(Math.max(0,u[0].x-w/2)),e:pos(Math.min(1,u[u.length-1].x+w/2)),t:eng(u.map(z=>z.c).join('')),h,u:u.filter(z=>z.c!=' '),pos,w});i=j}}
  const passt=H=>{const I=umk(H),be={};let n=0;for(const k of K){const[x,y]=abb(I,...k.p);for(const f of FELD){const dx=x-f.X,dy=y-f.Y-(f.n>1?Math.min(f.n-1,Math.max(0,Math.round((y-f.Y)/ZP)))*ZP:0);if(Math.abs(dx)>3.2||Math.abs(dy)>1.9)continue;const g=ART[f.a][0].test(k.t)?f.a=='txt'?.6:f.a=='zahl'?1:2:0;if(!g)continue;const d=Math.hypot(dx/3.2,dy/1.9),q=g*(1.2-d);if(!be[f.k]||q>be[f.k].q)be[f.k]={q,k,f,dy:y-f.Y-dy}}}for(const k in be)n+=be[k].q;return{n,be}};
  // Vermutungen aus zwei oder drei sicheren Stellen, zuerst grob gezählt, die besten verfeinert
  const V=[],st=(H,tol)=>{let n=0;for(const q of S){let g=0;for(const a of q.f){const[x,y]=abb(H,...PKT[a]),[u,v]=abb(H,PKT[a][0],PKT[a][1]+1),k=Math.hypot(u-x,v-y)||1,d=Math.hypot(x-q.p[0],y-q.p[1])/k;if(d<tol)g=Math.max(g,1-d/tol/2)}n+=g}return n},
   ok=H=>{const[a,b]=abb(H,105,40),[c,d]=abb(H,106,40),[e,f]=abb(H,105,41),u=Math.hypot(c-a,d-b),v=Math.hypot(e-a,f-b),w=Math.atan2(d-b,c-a)-A,k=((c-a)*(f-b)-(d-b)*(e-a))/u/v;return k>.8&&u/v>.55&&u/v<1.8&&Math.abs(Math.atan2(Math.sin(w),Math.cos(w)))<.2};
  const P2=[];for(let i=0;i<S.length;i++)for(const a of S[i].f)P2.push([...PKT[a],...S[i].p,1,i,a]);
  for(let i=0;i<P2.length;i++)for(let j=i+1;j<P2.length;j++){const p=P2[i],q=P2[j];if(p[5]==q[5]||p[6]==q[6])continue;const dx=q[0]-p[0],dy=q[1]-p[1],m=Math.hypot(dx,dy);if(m<18)continue;const X=q[2]-p[2],Y=q[3]-p[3],k=Math.hypot(X,Y)/m,w=Math.atan2(Y,X)-Math.atan2(dy,dx),hm=(S[p[5]].h+S[q[5]].h)/2/k;if(Math.abs(Math.atan2(Math.sin(w-A),Math.cos(w-A)))>.2||hm<1.8||hm>9)continue;const c=k*Math.cos(w),s=k*Math.sin(w),H=[c,-s,p[2]-c*p[0]+s*p[1],s,c,p[3]-s*p[0]-c*p[1],0,0];V.push({H,s:st(H,9)});
    for(let l=j+1;l<P2.length;l++){const r=P2[l];if(r[5]==p[5]||r[5]==q[5]||r[6]==p[6]||r[6]==q[6])continue;if(Math.abs(dx*(r[1]-p[1])-dy*(r[0]-p[0]))<500)continue;const H=passe([p,q,r],false);if(H&&ok(H))V.push({H,s:st(H,6)+.3})}}
  if(!V.length)return null;V.sort((a,b)=>b.s-a.s);let best=null;
  const fein=b=>{for(let it=0;it<8;it++){const P=Object.values(b.be).map(({k,f,q,dy})=>[f.X,f.Y+(dy||0),...k.p,q]);if(P.length<4)break;if(it>1)for(const q of S)for(const a of q.f)if(a[0]=='!'){const[x,y]=abb(umk(b.H),...q.p),p=PKT[a];if(Math.hypot(x-p[0],y-p[1])<(it<4?11:7))P.push([...p,...q.p,2])}const H=passe(P,!(it<2||P.length<9));if(!H||!ok(H))break;const r=passt(H);if(r.n<b.n-1.5)break;b={...r,H}}return b};
  const T=V.slice(0,60).map(v=>({...passt(v.H),H:v.H})).sort((a,b)=>b.n-a.n).slice(0,10);for(const t of T){const b=fein(t);if(!best||b.n>best.n)best=b}
  best.st=st(best.H,4);
  best.z=Object.keys(best.be).length;best.K=K;best.S=S;return best}
// Jedes Feld einzeln und genau ausschneiden
function stellen(F){const I=umk(F.H),M=Object.values(F.be),dv=(x,y)=>{let a=0,b=0,w=.6;for(const m of M){const[X,Y]=abb(I,...m.k.p),g=m.q*Math.exp(-(((X-x)/28)**2+((Y-y)/9)**2));a+=g*(X-m.f.X);b+=g*(Y-m.f.Y-(m.dy||0));w+=g}return[a/w,b/w]};
  const s=(x,y)=>{const a=abb(F.H,x,y),b=abb(F.H,x,y+1);return Math.hypot(a[0]-b[0],a[1]-b[1])},hh=M.map(m=>m.k.h/s(m.f.X,m.f.Y)).sort((a,b)=>a-b),h=Math.min(5.3,Math.max(3.6,hh[hh.length>>1]||4.4)),T=F.K.map(k=>({k,a:abb(I,...k.p),e:abb(I,...k.e)})),o=[];
  for(const f of FELD)for(let n=0;n<f.n;n++){const y=f.Y+n*ZP,[dx,dy]=dv(f.X,y),x0=f.x-.3+dx,x1=f.e-.35+dx,t=T.filter(({a,e})=>{const m=(a[1]+e[1])/2;return Math.abs(m-y-dy)<ZP*.5&&Math.min(e[0],x1)-Math.max(a[0],x0)>.5*Math.min(1.2,e[0]-a[0])});
    let xa=x0,xb=x1,yc=y+dy,ne=0;if(t.length){xa=Math.max(x0,Math.min(...t.map(q=>q.a[0]))-1.1);xb=Math.min(x1,Math.max(...t.map(q=>q.e[0]))+.9);let g=0,sy=0,sn=0;for(const q of t){const w=q.e[0]-q.a[0];g+=w;sy+=w*(q.a[1]+q.e[1])/2;sn+=q.e[1]-q.a[1]}yc=sy/g;ne=Math.max(-.03,Math.min(.03,sn/g))}
    o.push({k:f.k,n,f,xa,xb,yc,ne,h,da:!!t.length})}
  return o}
const feldBild=(b,H,c,W)=>schnitt(b,(u,v)=>{const x=c.xa+u*(c.xb-c.xa);return abb(H,x,c.yc+(v-.5)*c.h+c.ne*(x-(c.xa+c.xb)/2))},W||breit(c.xb-c.xa,c.h));
/* ---------- Ablauf ---------- */
const stand=(t,p)=>postMessage({typ:'stand',t,p});
const DAT=[['ort-wasm-simd.wasm',2.8],['lesen-1.onnx',.9],['lesen-2.onnx',1.1],['lesen-3.onnx',6.2]];
async function start(){if(LS.fertig)return;const G=DAT.reduce((s,x)=>s+x[1],0);let da=0;const B=[];
  for(const[f,mb]of DAT){const r=await fetch(f);if(!r.ok)throw'laden';const l=r.body?.getReader(),T=[];let n=0;if(l)for(;;){const{done,value}=await l.read();if(done)break;T.push(value);n+=value.length;stand('laden',(da+Math.min(1,n/(mb*(f.endsWith('wasm')?3.8e6:1e6)))*mb)/G)}else T.push(new Uint8Array(await r.arrayBuffer()));da+=mb;const u=new Uint8Array(T.reduce((s,x)=>s+x.length,0));let p=0;for(const t of T){u.set(t,p);p+=t.length}B.push(u)}
  ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=location.href.replace(/[^/]*$/,'');const o={executionProviders:['wasm']};
  LS.det=await ort.InferenceSession.create(B[1],o);LS.mini=await ort.InferenceSession.create(B[2],o);LS.gut=await ort.InferenceSession.create(B[3],o);LS.rec=LS.mini;LS.fertig=1}
const mitGut=async s=>{LS.rec=LS.gut;try{return await lies(s)}finally{LS.rec=LS.mini}};
// amtliche Prüfziffer der FIN (Feld 3): von rechts mal 2 bis 10, Rest durch 11, 10 = X
const PW=c=>c>='0'&&c<='9'?+c:c<='I'?c.charCodeAt()-64:c<='R'?c.charCodeAt()-73:c.charCodeAt()-81;
const finPz=f=>{const r=[...f].reverse().reduce((s,c,i)=>s+PW(c)*(i%9+2),0)%11;return r==10?'X':String(r)};
const AEHN={S:'5',5:'S6',B:'8',8:'B36',Z:'27',2:'Z7',G:'6C',6:'G8',D:'0',0:'DU',U:'V0',V:'UY',W:'VM',M:'W',N:'MH',H:'N',1:'7L',7:'1Z',3:'8',4:'A',A:'4',K:'X',X:'K',T:'7Y',Y:'VT',E:'F',F:'EP',P:'F',C:'G',L:'1',J:'',R:'K',9:''};
// FIN: 17 Zeichen, die letzten vier sind Ziffern, Prüfziffer muss passen. Sonst die wahrscheinlichste Lesart suchen, die passt
function finLesen(r,pz,zweit){const d=dekod(r,FINZ),ZF=d.Z.map((z,i)=>{const o=z.t*r.C,L=[];for(const n of nurI(FINZ))if(n){const c=LS.z[n];if(d.Z.length==17&&i>12&&!/\d/.test(c))continue;let p=0;for(let t=Math.max(0,z.t-1);t<=Math.min(r.T-1,z.t+1);t++)p=Math.max(p,r.P[t*r.C+n]);L.push([c,p])}L.sort((a,b)=>b[1]-a[1]);return L.slice(0,4)});
  let f=ZF.map((l,i)=>d.Z[i].p>.05&&(i<13||/\d/.test(d.Z[i].c)||ZF.length!=17)?d.Z[i].c:l[0][0]).join('');const p=d.p,gl=f==zweit;
  if(f.length!=17){if(zweit?.length==17&&pz&&finPz(zweit)==pz)return{t:zweit,ok:1,p};return{t:f,ok:0,p}}
  if(!/^[0-9X]$/.test(pz||''))return{t:f,ok:gl&&p>.9?1:0,p};if(finPz(f)==pz)return{t:f,ok:1,gepr:1,p};
  if(zweit?.length==17&&/^[A-HJ-NPR-Z0-9]{13}\d{4}$/.test(zweit)&&finPz(zweit)==pz)return{t:zweit,ok:1,gepr:1,p};
  let b=null;for(let i=0;i<17;i++){const l=[...ZF[i].filter(x=>x[0]!=f[i]&&x[1]>.002),...[...AEHN[f[i]]||''].filter(c=>i<13||/\d/.test(c)).map(c=>[c,.0015])];for(const[c,q]of l){const g=f.slice(0,i)+c+f.slice(i+1);if(finPz(g)==pz&&(!b||q>b.q))b={t:g,q}}}
  return b&&b.q>.02?{t:b.t,ok:0,p}:{t:f,ok:0,p}}
const OHNE=new Set(['2','16','21','12','Q','7.3','8.3','15.3','S.2','6','17']),EINZEL=new Set(['L','9','S.1','3','11','T','U.3','V.7']);
const weg0=t=>t.replace(/(?<!\d)0+(?=\d)/g,''),glatt=t=>t.replace(/[\s.,]+/g,'').replace(/O/g,'0').replace(/I/g,'1');
async function lesen(b){
  await start();stand('suchen',0);const{Z,A}=await zeilen(b);if(Z.length<8)return{fehl:'nichts'};
  const lang=Z.filter(z=>z.w>z.h*4).sort((x,y)=>y.p*y.w-x.p*x.w).slice(0,6),s=[0,0];for(const z of lang)for(const um of[0,1])s[um]+=dekod(await lies(schnitt(b,ausKasten(z,um),breit(z.w,z.h)))).p;const um=s[1]>s[0]?1:0,L=[];
  for(let i=0;i<Z.length;i++){const z=Z[i],r=dekod(await lies(schnitt(b,ausKasten(z,um),breit(z.w,z.h))));if(r.t)L.push({...r,z,um});if(i%6==0)stand('suchen',i/Z.length)}
  const F=finde(L,A+(um?Math.PI:0));if(!F||F.z<7||F.n<11||F.st<2.4)return{fehl:'form',text:L.map(l=>l.t).join(' ').slice(0,400)};
  const O={},Q=stellen(F).filter(q=>!OHNE.has(q.k)&&(q.da||EINZEL.has(q.k)));let i=0;
  const nimm=(k,n,t,ok,p,bild)=>{(O[k]??=[]).push({n,t,ok,p,bild})};let finR=null;
  for(const q of Q){stand('lesen',i++/Q.length);const nur=ART[q.f.a][1],re=ART[q.f.a][0],B=feldBild(b,F.H,q),mr=await lies(B);let m=dekod(mr,nur);if(!q.da&&(m.p<.55||!m.t||m.t=='-'))continue;const g=await mitGut(B);let d=dekod(g,nur);if(['txt','sprit','farbe'].includes(q.f.a)){const x=dekod(g,nur+KLEIN),kl=x.Z.filter(z=>KLEIN.includes(z.c)).length;if(kl>2&&kl>x.Z.length*.25&&x.p>d.p+.03){const gr=v=>({...v,t:v.t.replace(/ß/g,'ss').toUpperCase()});d=gr(x);m=gr(dekod(mr,nur+KLEIN))}}
    if(q.k=='E'){finR={g,m:m.t,B};continue}
    let t=d.t.trim().replace(/^[.,\/]+|[.,]+$/g,'').trim();if(!t||!q.da&&d.p<.7)continue;if(['14.1','10'].includes(q.k))t=t.replace(/O/g,'0');
    const rand=[[q.xa,q.yc],[q.xb,q.yc]].some(p=>{const[x,y]=abb(F.H,...p);return x<14||y<14||x>b.w-14||y>b.h-14});const gl=glatt(t)==glatt(m.t),min=Math.min(1,...d.Z.filter(z=>z.c!=' ').map(z=>z.p));let ok=re.test(re.source.includes(' ')||q.f.a=='txt'?t:t.replace(/\s+/g,''))&&(gl&&d.p>.75||d.p>.97&&min>.85);if(rand)ok=0;if(q.k=='K'&&!/^E\d{1,2}\*[\d\/]+\*\d{3,5}(\*\d{2})?$/i.test(t)&&/^E/i.test(t))ok=0;if(q.f.a=='datum'){const z=t.match(/^(\d\d)\.(\d\d)\.(\d{4})$/);if(!z||+z[1]<1||+z[1]>31||+z[2]<1||+z[2]>12)ok=0}
    nimm(q.k,q.n,t,ok?1:0,d.p,B)}
  if(finR){const pz=O['3']?.[0]?.t,r=finLesen(finR.g,pz,finR.m);nimm('E',0,r.t,r.ok,r.p,finR.B);if(r.gepr)O.E[0].gepr=1}
  // linker Teil: Kennzeichen, Halter, nächste HU. Lage über die gedruckten Beschriftungen nachstellen
  const I=umk(F.H);const RS=[];for(const q of F.S)for(const a of q.f)if(a[0]=='!'){const[x,y]=abb(I,...q.p),p=PKT[a];if(Math.hypot(x-p[0],y-p[1])<9)RS.push([p[1],x-p[0],y-p[1]])}
  const ver=y=>{let a=0,b=0,w=1e-6;for(const[Y,u,v]of RS){const g=1/(2+(Y-y)**2);a+=g*u;b+=g*v;w+=g}return[a/w,b/w]};
  const T=F.K.map(k=>({k,a:abb(I,...k.p),e:abb(I,...k.e)})).map(q=>{const y=(q.a[1]+q.e[1])/2,[dx,dy]=ver(y);return{...q,x0:q.a[0]-dx,x1:q.e[0]-dx,y:y-dy}}),sk=(()=>{const a=abb(F.H,30,60),c=abb(F.H,30,61);return Math.hypot(a[0]-c[0],a[1]-c[1])})();
  const bereich=async(k,x0,x1,y0,y1,nur,re,nurTreffer)=>{const M=T.filter(q=>q.y>y0&&q.y<y1&&q.x0>x0&&q.x0<x1&&(!re||re.test(q.k.t))).map(q=>{if(!nurTreffer)return q;const m=q.k.t.match(re),u=q.k.u.slice(m.index,m.index+m[0].length),z=q.k;return{...q,a:abb(I,...z.pos(u[0].x-z.w/2)),e:abb(I,...z.pos(u.at(-1).x+z.w/2))}}).sort((p,q)=>p.y-q.y||p.x0-q.x0),R=[];for(const q of M){const v=R.at(-1);if(v&&Math.abs(v.y-q.y)<1.9)v.l.push(q);else R.push({y:q.y,l:[q]})}
    let n=0;for(const r of R.slice(0,2)){const xa=Math.min(...r.l.map(q=>q.a[0]))-1,xb=Math.max(...r.l.map(q=>q.e[0]))+1.1,ya=r.l.reduce((s,q)=>s+q.a[1],0)/r.l.length,ye=r.l.reduce((s,q)=>s+q.e[1],0)/r.l.length,h=Math.max(3.4,...r.l.map(q=>q.k.h/sk)),B=feldBild(b,F.H,{xa,xb,yc:(ya+ye)/2,ne:Math.max(-.06,Math.min(.06,(ye-ya)/Math.max(8,xb-xa))),h}),d=dekod(await mitGut(B),nur),m=dekod(await lies(B),nur);let t=d.t.trim().replace(/^[.,:;'"\-]+|[,:;'"\-]+$/g,'').trim();if(k[0]=='C')t=t.replace(/(?<=[A-ZÄÖÜ])0(?=[A-ZÄÖÜ])/g,'O');if(t)nimm(k,n++,t,d.p>.9&&glatt(t)==glatt(m.t)?1:0,d.p,B)}};
  await bereich('A',2,50,45.6,52.3,GROSS+'ÄÖÜ'+ZIF+' -',/^[A-ZÄÖÜ]{1,3}[-:.·]?[A-Z]{1,2}[-]?\d{1,4}[EH]?$|^[A-ZÄÖÜ]{1,3}[-:.·]?[A-Z]{0,2}$|^[A-Z]{1,2}$|^\d{1,4}[EH]?$/);
  const NAM=GROSS+GROSS.toLowerCase()+'ÄÖÜäöüß'+ZIF+' .-/&,()',NB=/^(?!.*(NAMEODER|FIRMENN|VORNAM|ANSCHRIFT|KENNZEICH|AMTLICH)).+/;
  await bereich('C.1.1',2,56,54.3,64.7,NAM,NB);await bereich('C.1.2',2,56,67,73.4,NAM,NB);await bereich('C.1.3',2,56,75.7,87.5,NAM,NB);
  await bereich('X',0,58,85.5,95.6,ZIF+'/.',/\d{2}[\/.](20)?\d{2}(?!\d|\.)/,1);await bereich('I',18,60,92.5,101.5,ZIF+'.',/\d{2}\.\d{2}\.\d{4}/,1);
  stand('lesen',1);return{felder:O,mm:F.n}}
if(typeof onmessage!='undefined'&&typeof document=='undefined')onmessage=async e=>{try{const r=await lesen(e.data.b),T=[];for(const l of Object.values(r.felder||{}))for(const x of l)if(x.bild)T.push(x.bild.d.buffer);postMessage({typ:'fertig',...r},[...new Set(T)])}catch(x){postMessage({typ:'fehler',t:String(x?.message||x)})}};
