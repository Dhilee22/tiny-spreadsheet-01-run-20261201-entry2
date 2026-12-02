import{mkdirSync as M,readdirSync as D,readFileSync as R,writeFileSync as W}from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const fl=Math.floor;
const[DV,VL,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const fin=x=>isFinite(x)?x:NU;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(s){const t=[];let m,i=0;TK.lastIndex=0;while(m=TK.exec(s))t.push(m);
const op=v=>t[i]?.[5]===v;
const bn=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[a,b]=x[3].replaceAll('$','').split(':'),p=at(a),q=b?at(b):p;return b?['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:['r',p[0],p[1]]}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return['l',w==='TRUE'?true:w==='FALSE'?false:NM];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a]}
const y=cm();i++;return y};
const un=()=>{let a=op('-')||op('+')?['u',t[i++][5],un()]:pr();for(;op('%');i++)a=['p',a];return a};
const cm=bn(bn(bn(bn(bn(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cm()}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function wb(tx){const C=new Map(),L=[];
for(const ln of tx.split('\n')){if(!ln)continue;
const[rf,s]=ln.split('\t'),[c,r]=at(rf),x={c,r};
if(s[0]==='='){try{x.a=ps(s.slice(1))}catch{x.a=['l',VL]}L.push(rf)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x)}
const Fs=[...C.values()].filter(x=>x.a);
for(const f of Fs){const o=new Set();
const wk=n=>{const k=n[0];
if(k==='r'){const g=C.get(n[2]*32+n[1]);if(g&&g.a)o.add(g)}
else if(k==='g'){for(const g of Fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}
else if(k==='b'){wk(n[2]);wk(n[3])}
else if(k==='f'){for(const a of n[2])wk(a)}
else if(k==='u'||k==='p')wk(n[k==='p'?1:2])};
wk(f.a);f.dp=[...o]}
const cc=new Set();
for(const f of Fs){const sn=new Set(),sk=[...f.dp];
while(sk.length){const v=sk.pop();
if(v===f){cc.add(f);break}
if(!sn.has(v)){sn.add(v);for(const w of v.dp)sk.push(w)}}}
const gt=(c,r)=>{const x=C.get(r*32+c);
if(!x)return null;
if(!x.a)return x.v;
if(cc.has(x))return CI;
if(x.v===undefined)x.v=ev(x.a)??0;
return x.v};
const tn=v=>{if(v===null)return 0;
if(v?.e)return v;
if(typeof v!=='string')return+v;
const m=NR.exec(v);
return m===null?VL:m[2]==='%'?+m[1]/100:+m[1]};
const tt=v=>{if(typeof v==='string')return v;
if(v===null)return'';
if(v?.e)return v;
if(typeof v==='boolean')return v?'TRUE':'FALSE';
return v===0?'0':''+ +v.toPrecision(15)};
const tb=v=>{if(v===null)return false;
if(v?.e)return v;
if(typeof v!=='string')return!!v;
const u=v.toUpperCase();
return u==='TRUE'?true:u==='FALSE'?false:VL};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const od=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;
if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;
const ra=rk(a),rb=rk(b);
if(ra!==rb)return ra<rb?-1:1;
if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return(x>y)-(x<y)}
return(a>b)-(a<b)};
const st=(a,b)=>a!==null&&b!==null&&!a?.e&&!b?.e&&rk(a)===rk(b);
const rc=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const cf=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gt(c,r));return o};
const nb=a=>{const o=[];
for(const n of a){const q=rc(n);
if(q){for(const v of cf(q)){if(v?.e)return v;if(typeof v==='number')o.push(v)}}
else{const v=tn(ev(n));if(v?.e)return v;o.push(v)}}
return o};
const lk=(v,l,t)=>{let f=-1;
for(let k=0;k<l.length;k++){const x=l[k];
if(!st(x,v))continue;
const o=od(x,v);
if(t===0){if(o===0)return k}
else if(t===1?o<=0:o>=0)f=k;
else break}
return f};
const wh=v=>v?.e?v:Math.trunc(v);
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,l)=>{if(!cn(a,1,2))return VL;
const t=tt(ev(a[0]));if(t?.e)return t;
const n=a.length===2?wh(tn(ev(a[1]))):1;if(n?.e)return n;
if(n<0)return VL;
return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(!cn(a,1,1))return VL;
let n=tn(ev(a[0]));if(n?.e)return n;
n=fl(n);
if(n<61||n>2958465)return NU;
const d=new Date((n-25569)*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const G=f=>a=>{const x=nb(a);return x?.e?x:f(x)};
const F={SUM:G(x=>fin(x.reduce((s,y)=>s+y,0))),
AVERAGE:G(x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):DV),
MIN:G(x=>x.length?Math.min(...x):0),
MAX:G(x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cf(q))if(typeof v==='number')n++;continue}const v=ev(x);n+=typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!tn(v)?.e?1:0}return n},
IF:a=>{if(!cn(a,2,3))return VL;const c=tb(ev(a[0]));if(c?.e)return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!cn(a,3,4))return VL;
const v=ev(a[0]);if(v?.e)return v;if(v===null)return NA;
const q=rc(a[1]);if(!q)return VL;
const c=wh(tn(ev(a[2])));if(c?.e)return c;
const ap=a.length===4?tb(ev(a[3])):true;if(ap?.e)return ap;
if(c<1)return VL;
if(c>q[2]-q[0]+1)return RF;
const k=lk(v,cf([q[0],q[1],q[0],q[3]]),ap?1:0);
if(k<0)return NA;
return gt(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!cn(a,2,3))return VL;
const q=rc(a[0]);if(!q)return VL;
let r=wh(tn(ev(a[1])));if(r?.e)return r;
let c=1;
if(a.length===3){c=wh(tn(ev(a[2])));if(c?.e)return c}
else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return VL;
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;
return gt(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!cn(a,2,3))return VL;
const v=ev(a[0]);if(v?.e)return v;if(v===null)return NA;
const q=rc(a[1]);if(!q)return VL;
let t=1;
if(a.length===3){t=wh(tn(ev(a[2])));if(t?.e)return t;t=Math.sign(t)}
if(q[1]!==q[3]&&q[0]!==q[2])return NA;
const k=lk(v,cf(q),t);
return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cf(q):[ev(x)]){const t=tt(v);if(t?.e)return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!cn(a,1,1))return VL;const t=tt(ev(a[0]));return t?.e?t:t.length},
DATE:a=>{if(!cn(a,3,3))return VL;
const p=[];
for(const x of a){const y=wh(tn(ev(x)));if(y?.e)return y;p.push(y)}
const[y,m,d]=p;
if(y<1900||y>9999)return NU;
const mo=y*12+m-1,yy=fl(mo/12);
const s=Date.UTC(yy,mo-yy*12,1)/864e5+d-1+25569;
return s<61||s>2958465?NU:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='r')return gt(n[1],n[2]);
if(k==='g')return VL;
if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return x?.e?x:-x||0}
if(k==='p'){const x=tn(ev(n[1]));return x?.e?x:x/100}
if(k==='f')return F[n[1]]?F[n[1]](n[2]):NM;
return bi(n[1],ev(n[2]),ev(n[3]))}
function bi(op,a,b){
if(op==='&'){const s=tt(a);if(s?.e)return s;const t=tt(b);return t?.e?t:s+t}
if(op==='='||op==='<>'||op==='<'||op==='>'||op==='<='||op==='>='){if(a?.e)return a;if(b?.e)return b;
const o=od(a,b);
return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=tn(a);if(x?.e)return x;
const y=tn(b);if(y?.e)return y;
if(op==='+'||op==='-'||op==='*')return fin(op==='+'?x+y:op==='-'?x-y:x*y);
if(op==='/')return y===0?DV:fin(x/y);
if(x===0&&y===0)return NU;
if(x===0&&y<0)return DV;
const p=Math.pow(x,y);
return Number.isNaN(p)?NU:fin(p)}
const fm=v=>v?.e?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(v===0?0:v);
return L.map(rf=>{const[c,r]=at(rf);return rf+'\t'+fm(gt(c,r))+'\n'}).join('')}
for(const id of D(I).sort()){M(O+'/'+id,{recursive:true});W(O+'/'+id+'/values.txt',wb(R(I+'/'+id+'/workbook.txt','utf8')))}
