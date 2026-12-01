import fs from'node:fs';
const ie=v=>v&&v.e;
const th=e=>{throw e};
const[D,V,R,N,A,U,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const nn=v=>typeof v==='number',ss=v=>typeof v==='string',bb=v=>typeof v==='boolean';
const NUMRE=/^\s*([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)\s*(%?)\s*$/i;
const TR=/\s*(?:(\d+(\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tk(s){s=s.trim();const o=[];for(let a=0;a<s.length;){TR.lastIndex=a;const m=TR.exec(s);if(!m)th(0);a=TR.lastIndex;o.push(m);}return o;}
const cc=s=>[s.charCodeAt()&31,+s.slice(1)];
const co=c=>c[0]==="'"?c.slice(1):({TRUE:true,FALSE:false})[c]??(/^-?\d+(\.\d+)?$/.test(c)?+c:c);
function ps(s){const t=tk(s);let i=0;const rs=[];
 const op=v=>t[i]?.[6]===v;
 function e(p){let l=nu();for(;;){const x=t[i];if(!x?.[6])break;if(x[6]==='%'){i++;l=['p',l];continue;}const b=+'111233445'['=<>&+-*/^'.indexOf(x[6][0])];if(!(b>=p))break;i++;l=['b',x[6],l,e(b+1)];}return l;}
 function nu(){const x=t[i++];if(!x)th(0);
  if(x[6]==='('){const z=e(1);if(!op(')'))th(0);i++;return z;}
  if('+-'.includes(x[6]))return ['n',x[6],e(6)];
  if(x[1])return ['l',+x[1]];
  if(x[3])return ['l',x[3].slice(1,-1).replaceAll('""','"')];
  if(x[4]){const p=x[4].replaceAll('$','').split(':');const a=cc(p[0]);let n;if(p.length<2)n=['r',a[0],a[1]];else{const b=cc(p[1]);n=['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}rs.push(n);return n;}
  if(x[5]){const w=x[5].toUpperCase();if(op('(')){const a=[];i++;if(!op(')'))do{a.push(e(1));}while(op(',')&&i++);if(!op(')'))th(0);i++;return ['f',w,a];}return{TRUE:['l',true],FALSE:['l',false]}[w]||['m',w];}
  th(0);}
 const tr=e(1);if(i<t.length)th(0);return [tr,rs];}
function ms(cells){
 const at=new Map();
 for(const cl of cells){const f=cl[3][0]==='=';let a,r=[];if(f){try{[a,r]=ps(cl[3].slice(1));}catch{a=['m','?'];}}at.set(cl[2]*32+cl[1],[cl[1],cl[2],f,a,f?null:co(cl[3]),r]);}
 const fs=[...at.values()].filter(x=>x[2]);
 for(const x of fs){x[6]=[];for(const n of x[5]){if(n[0]==='r'){const g=at.get(n[2]*32+n[1]);if(g?.[2])x[6].push(g);}else for(const g of fs)if(g[0]>=n[1]&&g[0]<=n[3]&&g[1]>=n[2]&&g[1]<=n[4])x[6].push(g);}}
 const circ=new Set();
 const cy=(t,v,s)=>{for(const w of v[6])if(w===t||!s.has(w)&&s.add(w)&&cy(t,w,s))return 1;return 0;};
 for(const f of fs)if(cy(f,f,new Set([f])))circ.add(f);
 const fin=x=>Number.isFinite(x)?x:U;
 const cv=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x[2])return x[4];if(circ.has(x))return C;if(x[4]===null)try{x[4]=ev(x[3])??0;}catch(e){x[4]=e;}return x[4];};
 const tn=v=>{if(nn(v))return v;if(v===null)return 0;if(bb(v))return v?1:0;const m=NUMRE.exec(v);if(!m)th(V);return m[4]?+m[1]/100:+m[1];};
 const tt=v=>{if(ie(v))th(v);return ss(v)?v:v===null?'':bb(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15));};
 const tb=v=>bb(v)?v:v===null?false:nn(v)?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??th(V);
 const rk=v=>nn(v)?0:ss(v)?1:2;
 const od=(a,b)=>{a??=nn(b)?0:ss(b)?'':false;b??=nn(a)?0:ss(a)?'':false;const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return(a-b)||0;};
 const st=(a,b)=>a!==null&&!ie(a)&&rk(a)===rk(b);
 const rq=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
 const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
 const ns=a=>{const o=[];for(const g of a){const q=rq(g);if(q){o.push(...cs(q).filter(v=>ie(v)?th(v):nn(v)));}else o.push(tn(ev(g)));}return o;};
 const lk=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(!st(x,v))continue;const o=od(x,v);if(!t&&!o)return k;if(t&&t*o<=0)f=k;else if(t)break;}return f;};
 const Z=n=>Math.trunc(tn(ev(n)));
 const ag=(a,f)=>f(ns(a));
 const W=(l,h,f)=>a=>a.length<l||a.length>h?V:f(a);
 function sd(a,l){const t=tt(ev(a[0]));const n=a[1]?Z(a[1]):1;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):'';}
 function pt(a,k){const n=Z(a[0]);if(n<61||n>2958465)return U;return +new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[k];}
 const ar=f=>(a,b)=>f(tn(a()),tn(b()));
 const B={
  '+':ar((x,y)=>fin(x+y)),
  '-':ar((x,y)=>fin(x-y)),
  '*':ar((x,y)=>fin(x*y)),
  '/':ar((x,y)=>!y?D:fin(x/y)),
  '^':ar((x,y)=>!x&&!y?U:!x&&y<0?D:fin(x**y)),
  '&':(a,b)=>tt(a())+tt(b()),
 };
 for(const[o,f]of[['=',c=>c===0],['<>',c=>c!==0],['<',c=>c<0],['>',c=>c>0],['<=',c=>c<=0],['>=',c=>c>=0]])B[o]=(a,b)=>f(od(a(),b()));
 const F={
  SUM:a=>fin(ns(a).reduce((s,y)=>s+y,0)),
  AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):D),
  MIN:a=>ag(a,x=>x.reduce((m,y)=>y<m?y:m,x[0]??0)),
  MAX:a=>ag(a,x=>x.reduce((m,y)=>y>m?y:m,x[0]??0)),
  COUNT:a=>a.flatMap(n=>rq(n)?cs(rq(n)).filter(nn):[(()=>{try{return ev(n);}catch{return null;}})()]).filter(v=>nn(v)||bb(v)||ss(v)&&NUMRE.test(v)).length,
  IF:W(2,3,a=>tb(ev(a[0]))?ev(a[1]):ev(a[2]||['l',false])),
  VLOOKUP:W(3,4,([v,t,c,x],q=rq(t))=>{const z=ev(v);if(z===null)return A;if(!q)return V;const y=Z(c);const p=!x||tb(ev(x));if(y<1)return V;if(y>q[2]-q[0]+1)return R;const k=lk(z,cs([q[0],q[1],q[0],q[3]]),p);return k<0?A:cv(q[0]+y-1,q[1]+k);}),
  INDEX:W(2,3,([t,r,c],q=rq(t))=>{if(!q)return V;const h=q[3]-q[1]+1,w=q[2]-q[0]+1;let y=Z(r),x=c?Z(c):1;if(!c&&h===1&&w>1){x=y;y=1;}if(y<1||x<1)return V;if(y>h||x>w)return R;return cv(q[0]+x-1,q[1]+y-1);}),
  MATCH:W(2,3,([v,t,x],q=rq(t))=>{const z=ev(v);if(z===null)return A;if(!q)return V;const y=x?Math.sign(Z(x)):1;if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=lk(z,cs(q),y);return k<0?A:k+1;}),
  CONCAT:a=>{let s='';for(const g of a){const q=rq(g);for(const v of q?cs(q):[ev(g)])s+=tt(v);}return s;},
  LEFT:W(1,2,a=>sd(a,1)),
  RIGHT:W(1,2,a=>sd(a,0)),
  LEN:W(1,1,a=>tt(ev(a[0])).length),
  DATE:W(3,3,a=>{const[y,m,d]=a.map(Z);if(y<1900||y>9999)return U;const s=Date.UTC(y,m-1,1)/864e5+d+25568;return s>=61&&s<=2958465?s:U;}),
 };
 for(const[k,i]of[['YEAR',0],['MONTH',1],['DAY',2]])F[k]=W(1,1,a=>pt(a,i));
 function ev(n){const k=n[0];let v;if(k==='l')v=n[1];else if(k==='r')v=cv(n[1],n[2]);else if(k==='g')th(V);else if(k==='m')th(N);else if(k==='n'){const x=ev(n[2]);v=n[1]==='+'?x:-tn(x)||0;}else if(k==='p')v=tn(ev(n[1]))/100;else if(k==='f')v=(F[n[1]]||th(N))(n[2]);else v=B[n[1]](()=>ev(n[2]),()=>ev(n[3]));if(ie(v))th(v);return v;}
 return cv;
}
const fm=v=>ie(v)?v.e:bb(v)?v?'TRUE':'FALSE':ss(v)?JSON.stringify(v):''+(v||0);
function ew(t){const c=[];for(const l of t.split('\n')){if(!l)continue;const i=l.indexOf('\t'),r=l.slice(0,i);c.push([r,r.charCodeAt()&31,+r.slice(1),l.slice(i+1)]);}const v=ms(c);let o='';for(const x of c)if(x[3][0]==='=')o+=x[0]+'\t'+fm(v(x[1],x[2]))+'\n';return o;}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const d of fs.readdirSync(I)){fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',ew(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')));}
